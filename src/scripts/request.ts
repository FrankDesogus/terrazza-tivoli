/**
 * "Prepara la richiesta" (elemento <request-builder>).
 * Compone il messaggio sul dispositivo dell'utente: nessun dato viene inviato al sito.
 * Le regole stanno in src/lib/request.ts; qui c'è solo il collegamento con la pagina.
 */
import { addDays, isIsoDate, todayInRome } from '../lib/availability/dates.ts';
import { evaluateRequest, type RequestField, type RequestLabels, type RequestRoom, type RequestState } from '../lib/request.ts';
import { listenForRoomLinks, ROOM_EVENT, type RoomEventDetail } from './events.ts';

interface RequestConfig {
  locale: string;
  whatsapp: string | null;
  rooms: RequestRoom[];
  labels: RequestLabels & {
    previewBlocked: string;
    blocked: string;
    copied: string;
    copyFailed: string;
  };
}

class RequestBuilder extends HTMLElement {
  #config: RequestConfig | null = null;
  #state: RequestState | null = null;
  #ready = false;
  #statusTimer: number | undefined;

  #onRoomEvent = (event: Event) => {
    const detail = (event as CustomEvent<RoomEventDetail>).detail;
    const select = this.querySelector<HTMLSelectElement>('select[name="room"]');
    if (!detail || !select) return;
    if (![...select.options].some((option) => option.value === detail.room)) return;
    select.value = detail.room;
    this.#update();
  };

  connectedCallback(): void {
    if (this.#ready) return;
    try {
      this.#config = JSON.parse(this.dataset.config ?? '') as RequestConfig;
    } catch {
      return;
    }
    this.#ready = true;

    const form = this.querySelector('form');
    const arrival = this.#input('arrival');
    const departure = this.#input('departure');
    const select = this.querySelector<HTMLSelectElement>('select[name="room"]');

    // Il selettore di data non propone giorni passati (i valori scritti a mano sono comunque controllati).
    const today = todayInRome();
    if (arrival) arrival.min = today;
    if (departure) departure.min = addDays(today, 1);

    const fromUrl = new URLSearchParams(window.location.search).get('room');
    if (fromUrl && select && [...select.options].some((option) => option.value === fromUrl)) {
      select.value = fromUrl;
    }

    form?.addEventListener('submit', (event) => event.preventDefault());
    form?.addEventListener('input', () => this.#update());
    form?.addEventListener('change', () => this.#update());
    this.querySelector('[data-req-copy]')?.addEventListener('click', (event) => {
      if (this.#blocked(event)) return;
      void this.#copy();
    });
    const send = this.querySelector<HTMLAnchorElement>('a[data-req-send]');
    send?.addEventListener('click', (event) => void this.#blocked(event));
    send?.addEventListener('keydown', (event) => {
      if (event.key === 'Enter' || event.key === ' ') void this.#blocked(event);
    });
    document.addEventListener(ROOM_EVENT, this.#onRoomEvent);
    listenForRoomLinks();

    this.#update();
  }

  disconnectedCallback(): void {
    document.removeEventListener(ROOM_EVENT, this.#onRoomEvent);
  }

  #input(name: string): HTMLInputElement | null {
    return this.querySelector<HTMLInputElement>(`input[name="${name}"]`);
  }

  #field(name: RequestField): HTMLInputElement | null {
    return this.#input(name);
  }

  /** Se la richiesta non è pronta, impedisce l'azione e porta al campo da sistemare. */
  #blocked(event: Event): boolean {
    if (!this.#state || this.#state.status === 'ready') return false;
    event.preventDefault();
    const first = this.#state.fields[0];
    (first ? this.#field(first) : null)?.focus();
    this.#say(this.#config?.labels.blocked ?? '');
    return true;
  }

  #say(text: string): void {
    const status = this.querySelector<HTMLElement>('[data-req-status]');
    if (!status) return;
    status.textContent = text;
    window.clearTimeout(this.#statusTimer);
    this.#statusTimer = window.setTimeout(() => {
      status.textContent = '';
    }, 5000);
  }

  #show(selector: string, text: string | null): void {
    const element = this.querySelector<HTMLElement>(selector);
    if (!element) return;
    element.textContent = text ?? '';
    element.hidden = !text;
  }

  #update(): void {
    const config = this.#config;
    if (!config) return;
    const select = this.querySelector<HTMLSelectElement>('select[name="room"]');
    const arrival = this.#input('arrival');
    const departure = this.#input('departure');
    const guests = this.#input('guests');

    // Con l'arrivo indicato, il selettore della partenza parte dal giorno dopo.
    if (departure && arrival && isIsoDate(arrival.value)) departure.min = addDays(arrival.value, 1);

    // Un campo numerico con testo non valido restituisce '' ma segnala badInput: va trattato come errore.
    const guestsText = guests?.validity.badInput ? '?' : (guests?.value ?? '');

    const state = evaluateRequest(
      {
        roomId: select?.value ?? '',
        arrival: arrival?.value ?? '',
        departure: departure?.value ?? '',
        guests: guestsText,
      },
      { rooms: config.rooms, labels: config.labels, locale: config.locale, today: todayInRome() },
    );
    this.#state = state;

    // Date: l'invito a completare sostituisce la riga d'aiuto; l'errore ha la sua riga con role="alert".
    const hint = this.querySelector<HTMLElement>('[data-req-dates-hint]');
    if (hint) {
      hint.dataset.default ??= hint.textContent ?? '';
      hint.textContent = state.datesKind === 'hint' ? state.datesText : hint.dataset.default;
      hint.classList.toggle('is-active', state.datesKind === 'hint');
    }
    this.#show('[data-req-dates-error]', state.datesKind === 'error' ? state.datesText : null);
    for (const [name, input] of [['arrival', arrival], ['departure', departure]] as const) {
      input?.setAttribute('aria-invalid', String(state.datesKind === 'error' && state.fields.includes(name)));
    }

    // Ospiti: errore bloccante oppure avviso sulla capienza (il numero non viene toccato).
    this.#show('[data-req-guests-error]', state.guestsError);
    this.#show('[data-req-guests-note]', state.guestsError ? null : state.capacityNote);
    guests?.setAttribute('aria-invalid', String(Boolean(state.guestsError)));

    const ready = state.status === 'ready';
    const preview = this.querySelector<HTMLElement>('[data-req-message]');
    if (preview) {
      preview.textContent = ready ? state.message : config.labels.previewBlocked;
      preview.classList.toggle('is-blocked', !ready);
    }
    this.dataset.status = state.status;

    const send = this.querySelector<HTMLAnchorElement>('a[data-req-send]');
    if (send && config.whatsapp) {
      if (ready && state.message) {
        send.href = `https://wa.me/${config.whatsapp}?text=${encodeURIComponent(state.message)}`;
        send.removeAttribute('aria-disabled');
        send.removeAttribute('role');
        send.removeAttribute('tabindex');
      } else {
        // Nessun collegamento finché la richiesta non è coerente.
        send.removeAttribute('href');
        send.setAttribute('role', 'link');
        send.setAttribute('aria-disabled', 'true');
        send.setAttribute('tabindex', '0');
      }
    }
    const copy = this.querySelector<HTMLButtonElement>('[data-req-copy]');
    if (copy) {
      if (ready) copy.removeAttribute('aria-disabled');
      else copy.setAttribute('aria-disabled', 'true');
    }
  }

  async #copy(): Promise<void> {
    const labels = this.#config?.labels;
    const preview = this.querySelector<HTMLElement>('[data-req-message]');
    if (!labels || !preview || this.#state?.status !== 'ready') return;

    let ok = false;
    try {
      await navigator.clipboard.writeText(this.#state.message ?? '');
      ok = true;
    } catch {
      // Niente appunti (es. permesso negato): si seleziona il testo per la copia manuale.
      const range = document.createRange();
      range.selectNodeContents(preview);
      const selection = window.getSelection();
      selection?.removeAllRanges();
      selection?.addRange(range);
    }
    this.#say(ok ? labels.copied : labels.copyFailed);
  }
}

if (!customElements.get('request-builder')) {
  customElements.define('request-builder', RequestBuilder);
}
