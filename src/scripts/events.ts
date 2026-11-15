/**
 * Evento con cui le parti della pagina si comunicano la camera scelta
 * (calendario, modulo di richiesta, pulsanti "Vedi la disponibilità").
 */
export const ROOM_EVENT = 'terrazza:room';

export interface RoomEventDetail {
  room: string;
  origin?: unknown;
}

export function announceRoom(room: string, origin?: unknown): void {
  const detail: RoomEventDetail = { room, origin };
  document.dispatchEvent(new CustomEvent(ROOM_EVENT, { detail }));
}

let listening = false;

/** Qualsiasi link o pulsante con data-select-room="<id camera>" seleziona quella camera. */
export function listenForRoomLinks(): void {
  if (listening) return;
  listening = true;
  document.addEventListener('click', (event) => {
    if (!(event.target instanceof Element)) return;
    const trigger = event.target.closest<HTMLElement>('[data-select-room]');
    const room = trigger?.dataset.selectRoom;
    if (room) announceRoom(room, trigger);
  });
}
