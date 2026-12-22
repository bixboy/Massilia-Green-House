/** Dates de séjour : champs <input type="date"> (AAAA-MM-JJ), calculs en UTC pour ignorer l'heure d'été. */
const DAY = 86_400_000;

const toIso = (time: number): string => new Date(time).toISOString().slice(0, 10);

/** Date du jour chez le visiteur, au format AAAA-MM-JJ. */
export function today(now = new Date()): string {
  return toIso(Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()));
}

export function addDays(iso: string, days: number): string {
  return toIso(Date.parse(iso) + days * DAY);
}

/** Nombre de nuits, ou 0 si les dates sont absentes ou incohérentes. */
export function countNights(from: string, to: string): number {
  const nights = (Date.parse(to) - Date.parse(from)) / DAY;
  return Number.isInteger(nights) && nights > 0 ? nights : 0;
}

export interface Quote {
  nights: number;
  room: number;
  breakfast: number;
  total: number;
}

/** Le prix de la chambre est fixe par nuit ; le petit déjeuner est compté par personne et par nuit. */
export function quote(from: string, to: string, roomPrice: number, guests: number, breakfastPrice: number): Quote {
  const nights = countNights(from, to);
  const room = nights * roomPrice;
  const breakfast = nights * guests * breakfastPrice;
  return { nights, room, breakfast, total: room + breakfast };
}

/** Interdit les dates passées et garde le départ après l'arrivée. */
export function bindStayDates(form: HTMLFormElement): void {
  const from = form.querySelector<HTMLInputElement>('[name="arrivee"]');
  const to = form.querySelector<HTMLInputElement>('[name="depart"]');
  if (!from || !to) return;
  const sync = () => {
    from.min = today();
    to.min = addDays(from.value || from.min, 1);
    if (from.value && to.value && to.value < to.min) to.value = to.min;
  };
  from.addEventListener('change', sync);
  sync();
}
