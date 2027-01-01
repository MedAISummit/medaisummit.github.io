// The programme stores the UTC instants the two databases recorded. The summit itself ran on
// the Tehran clock, so both are printed wherever a session time appears: the Tehran time is the
// one a participant experienced, and the UTC time is the one the record holds.
//
// These were written inside the schedule component. The talk pages need the same three
// sentences, and a second copy of a time conversion is how two pages come to disagree about
// when a talk happened.

// Tehran is UTC+03:30 and observed no change during the summit. Every session falls between
// 08:00 and 20:10 Tehran, so no slot crosses midnight and a plain minute offset is honest here.
const TEHRAN_OFFSET_MINUTES = 3 * 60 + 30

export const toTehran = (hhmm: string): string => {
  const [h, m] = hhmm.split(':').map(Number)
  const total = h * 60 + m + TEHRAN_OFFSET_MINUTES
  return `${String(Math.floor(total / 60)).padStart(2, '0')}:${String(total % 60).padStart(2, '0')}`
}

const MONTHS = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
]

// Deliberately not Intl: the date is a plain calendar date with no instant behind it, and
// parsing it into a Date would move it by the reader's own offset.
export const dayLabel = (iso: string): string => {
  const [y, m, d] = iso.split('-').map(Number)
  return `${d} ${MONTHS[m - 1]} ${y}`
}

// The Gregorian date the summit's own Persian pages carried as well, for a reader who knows the
// edition by its Jalali dates. The summit published both, so both stay.
export const minutesBetween = (start: string, end: string): number => {
  const [sh, sm] = start.split(':').map(Number)
  const [eh, em] = end.split(':').map(Number)
  return eh * 60 + em - (sh * 60 + sm)
}
