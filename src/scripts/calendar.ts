/**
 * Calendario delle disponibilità (elemento <availability-calendar>).
 *
 * Il markup di base è generato da AvailabilityCalendar.astro; qui si caricano
 * i dati (dimostrativi o dall'endpoint), si disegnano i mesi e si gestiscono
 * cambio mese e cambio camera. Ogni giorno riporta lo stato anche come testo,
 * così il calendario è leggibile senza colori e con uno screen reader.
 */
import { loadAvailability } from '../lib/availability/client.ts';
import {
  addMonths,
  daysInMonth,
  firstOfMonth,
  parseIso,
  toIso,
  toNoonUtc,
  todayInRome,
  weekdayMondayFirst,
} from '../lib/availability/dates.ts';
import { countStatuses, dayStatus } from '../lib/availability/status.ts';
import type { AvailabilityPayload, DayStatus, IsoDate, RoomAvailability } from '../lib/availability/types.ts';
import { announceRoom, listenForRoomLinks, ROOM_EVENT, type RoomEventDetail } from './events.ts';

interface CalendarConfig {
  source: 'demo' | 'api';
  endpoint: string;
  roomIds: string[];
  demoUnconfigured: string[];
  demoKnownDays: number;
  monthsAhead: number;
  months: number;
  locale: string;
  rooms: { id: string; name: string }[];
  labels: {
    free: string;
    busy: string;
    unknown: string;
    past: string;
    today: string;
    updatedLabel: string;
    updatedDemo: string;
    updatedNever: string;
    stateUnconfigured: string;
    stateError: string;
    stateStale: string;
    monthSummary: string;
    calendarOf: string;
  };
}

function element<K extends keyof HTMLElementTagNameMap>(tag: K, className?: string, text?: string) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

class AvailabilityCalendar extends HTMLElement {
  #config: CalendarConfig | null = null;
  #payload: AvailabilityPayload | null = null;
  #room = '';
  #today: IsoDate = '';
  #month: IsoDate = '';
  #minMonth: IsoDate = '';
  #maxMonth: IsoDate = '';
  #ready = false;

  #monthsEl: HTMLElement | null = null;
  #titleEl: HTMLElement | null = null;
  #stateEl: HTMLElement | null = null;
  #updatedEl: HTMLElement | null = null;
  #liveEl: HTMLElement | null = null;
  #prev: HTMLButtonElement | null = null;
  #next: HTMLButtonElement | null = null;

  #onRoomEvent = (event: Event) => {
    const detail = (event as CustomEvent<RoomEventDetail>).detail;
    if (!detail || detail.origin === this) return;
    this.#setRoom(detail.room, false);
  };

  connectedCallback(): void {
    if (this.#ready) return;
    try {
      this.#config = JSON.parse(this.dataset.config ?? '') as CalendarConfig;
    } catch {
      return;
    }
    const config = this.#config;
    this.#ready = true;

    this.#monthsEl = this.querySelector('[data-cal-months]');
    this.#titleEl = this.querySelector('[data-cal-title]');
    this.#stateEl = this.querySelector('[data-cal-state]');
    this.#updatedEl = this.querySelector('[data-cal-updated]');
    this.#liveEl = this.querySelector('[data-cal-live]');
    this.#prev = this.querySelector('[data-cal-prev]');
    this.#next = this.querySelector('[data-cal-next]');

    this.#today = todayInRome();
    this.#minMonth = firstOfMonth(this.#today);
    this.#maxMonth = addMonths(this.#minMonth, config.monthsAhead);
    this.#month = this.#minMonth;

    const known = (id: string | null | undefined) => Boolean(id) && config.rooms.some((room) => room.id === id);
    const fromUrl = new URLSearchParams(window.location.search).get('room');
    this.#room = [fromUrl, this.dataset.room, config.rooms[0]?.id].find(known) ?? '';
    this.#syncRadios();

    this.setAttribute('role', 'group');
    this.#updateLabel();

    this.#prev?.addEventListener('click', () => this.#shift(-1));
    this.#next?.addEventListener('click', () => this.#shift(1));
    this.addEventListener('change', (event) => {
      const input = event.target;
      if (input instanceof HTMLInputElement && input.type === 'radio') this.#setRoom(input.value, true);
    });
    this.querySelector('[data-cal-ask]')?.addEventListener('click', () => this.#broadcast());
    document.addEventListener(ROOM_EVENT, this.#onRoomEvent);
    listenForRoomLinks();

    void loadAvailability({
      source: config.source,
      endpoint: config.endpoint,
      roomIds: config.roomIds,
      demoUnconfigured: config.demoUnconfigured,
      demoKnownDays: config.demoKnownDays,
    }).then((payload) => {
      this.#payload = payload;
      this.#render(false);
    });
  }

  disconnectedCallback(): void {
    document.removeEventListener(ROOM_EVENT, this.#onRoomEvent);
  }

  #broadcast(): void {
    announceRoom(this.#room, this);
  }

  #syncRadios(): void {
    for (const input of this.querySelectorAll<HTMLInputElement>('input[type="radio"]')) {
      input.checked = input.value === this.#room;
    }
  }

  #roomName(): string {
    return this.#config?.rooms.find((room) => room.id === this.#room)?.name ?? '';
  }

  #updateLabel(): void {
    if (!this.#config) return;
    this.setAttribute('aria-label', this.#config.labels.calendarOf.replace('{room}', this.#roomName()));
  }

  #setRoom(id: string, fromUser: boolean): void {
    if (!this.#config || id === this.#room) return;
    if (!this.#config.rooms.some((room) => room.id === id)) return;
    this.#room = id;
    this.#syncRadios();
    this.#updateLabel();
    this.#render(true);
    if (fromUser) this.#broadcast();
  }

  #shift(delta: number): void {
    const target = addMonths(this.#month, delta);
    if (target < this.#minMonth || target > this.#maxMonth) return;
    this.#month = target;
    this.#render(true);
  }

  #monthLabel(first: IsoDate): string {
    return new Intl.DateTimeFormat(this.#config?.locale, {
      month: 'long',
      year: 'numeric',
      timeZone: 'UTC',
    }).format(toNoonUtc(first));
  }

  #weekdays(): { short: string; long: string }[] {
    const locale = this.#config?.locale;
    const short = new Intl.DateTimeFormat(locale, { weekday: 'short', timeZone: 'UTC' });
    const long = new Intl.DateTimeFormat(locale, { weekday: 'long', timeZone: 'UTC' });
    // Il 1° gennaio 2024 era un lunedì.
    return Array.from({ length: 7 }, (_, i) => {
      const day = toNoonUtc(toIso(2024, 1, 1 + i));
      return { short: short.format(day).replace('.', ''), long: long.format(day) };
    });
  }

  #buildMonth(first: IsoDate, room: RoomAvailability | undefined): { node: HTMLElement; statuses: DayStatus[] } {
    const labels = this.#config!.labels;
    const { year, month } = parseIso(first);
    const statuses: DayStatus[] = [];

    const wrapper = element('div', 'cal__month');
    const table = element('table', 'cal__table');
    table.append(element('caption', 'cal__caption', this.#monthLabel(first)));

    const head = element('thead');
    const headRow = element('tr');
    for (const day of this.#weekdays()) {
      const th = element('th');
      th.scope = 'col';
      const visible = element('span', undefined, day.short);
      visible.setAttribute('aria-hidden', 'true');
      th.append(visible, element('span', 'sr-only', day.long));
      headRow.append(th);
    }
    head.append(headRow);
    table.append(head);

    const body = element('tbody');
    let row = element('tr');
    const offset = weekdayMondayFirst(first);
    for (let i = 0; i < offset; i++) row.append(element('td', 'cal__pad'));

    const total = daysInMonth(first);
    for (let day = 1; day <= total; day++) {
      const date = toIso(year, month, day);
      const status = dayStatus(room, date, this.#today);
      statuses.push(status);

      const cell = element('td', `cal__day is-${status}`);
      if (date === this.#today) cell.classList.add('is-today');
      cell.dataset.date = date;
      cell.dataset.status = status;

      cell.append(element('span', 'cal__num', String(day)));
      if (status === 'unknown') {
        const mark = element('span', 'cal__mark', '?');
        mark.setAttribute('aria-hidden', 'true');
        cell.append(mark);
      }
      const spoken = date === this.#today ? `, ${labels[status]} (${labels.today})` : `, ${labels[status]}`;
      cell.append(element('span', 'sr-only', spoken));

      row.append(cell);
      if ((offset + day) % 7 === 0) {
        body.append(row);
        row = element('tr');
      }
    }
    if (row.children.length > 0) {
      while (row.children.length < 7) row.append(element('td', 'cal__pad'));
      body.append(row);
    }
    table.append(body);
    wrapper.append(table);
    return { node: wrapper, statuses };
  }

  #formatInstant(iso: string): string {
    return new Intl.DateTimeFormat(this.#config?.locale, {
      dateStyle: 'medium',
      timeStyle: 'short',
      timeZone: 'Europe/Rome',
    }).format(new Date(iso));
  }

  #render(announce: boolean): void {
    const config = this.#config;
    const payload = this.#payload;
    if (!config || !payload || !this.#monthsEl) return;
    const labels = config.labels;
    const room = payload.rooms[this.#room];

    const nodes: HTMLElement[] = [];
    let firstStatuses: DayStatus[] = [];
    for (let i = 0; i < config.months; i++) {
      const built = this.#buildMonth(addMonths(this.#month, i), room);
      if (i === 0) firstStatuses = built.statuses;
      nodes.push(built.node);
    }
    this.#monthsEl.replaceChildren(...nodes);

    if (this.#titleEl) this.#titleEl.textContent = this.#roomName();
    if (this.#prev) this.#prev.disabled = this.#month <= this.#minMonth;
    if (this.#next) this.#next.disabled = this.#month >= this.#maxMonth;

    if (this.#stateEl) {
      const message =
        room?.status === 'unconfigured'
          ? labels.stateUnconfigured
          : room?.status === 'stale'
            ? labels.stateStale
            : !room || room.status === 'error'
              ? labels.stateError
              : '';
      this.#stateEl.textContent = message;
      this.#stateEl.hidden = message === '';
    }

    if (this.#updatedEl) {
      const value =
        payload.kind === 'demo'
          ? labels.updatedDemo
          : room?.lastSuccess
            ? this.#formatInstant(room.lastSuccess)
            : labels.updatedNever;
      this.#updatedEl.textContent = `${labels.updatedLabel}: ${value}`;
    }

    this.dataset.state = room?.status ?? 'error';
    this.dataset.month = this.#month;
    this.dataset.activeRoom = this.#room;

    if (announce && this.#liveEl) {
      const counts = countStatuses(firstStatuses);
      this.#liveEl.textContent = `${this.#roomName()} – ${labels.monthSummary
        .replace('{month}', this.#monthLabel(this.#month))
        .replace('{free}', String(counts.free))
        .replace('{busy}', String(counts.busy))
        .replace('{unknown}', String(counts.unknown))}`;
    }
  }
}

if (!customElements.get('availability-calendar')) {
  customElements.define('availability-calendar', AvailabilityCalendar);
}
