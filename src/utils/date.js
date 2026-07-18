// AB1 Date utilities
// Includes an arithmetic Hijri conversion using the tabular (Kuwaiti) algorithm,
// which is the well-known approximation used by Microsoft Windows and close to
// the Umm al-Qura calendar. No external dependencies.

const HIJRI_MONTHS_EN = [
  'Muharram',
  "Safar",
  "Rabi' al-Awwal",
  "Rabi' al-Thani",
  'Jumada al-Awwal',
  'Jumada al-Thani',
  'Rajab',
  "Sha'ban",
  'Ramadan',
  'Shawwal',
  "Dhu al-Qi'dah",
  'Dhu al-Hijjah'
]

const HIJRI_MONTHS_AR = [
  'مُحَرَّم',
  'صَفَر',
  'رَبيع الأَوَّل',
  'رَبيع الثاني',
  'جُمادى الأولى',
  'جُمادى الآخرة',
  'رَجَب',
  'شَعْبان',
  'رَمَضان',
  'شَوّال',
  'ذو القِعْدة',
  'ذو الحِجّة'
]

const GREGORIAN_DAYS = [
  'Sunday',
  'Monday',
  'Tuesday',
  'Wednesday',
  'Thursday',
  'Friday',
  'Saturday'
]

const GREGORIAN_MONTHS = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December'
]

/**
 * Get today's date key in "YYYY-MM-DD" format (local time).
 * @param {Date} [date]
 * @returns {string}
 */
export function getTodayKey(date = new Date()) {
  const y = date.getFullYear()
  const m = String(date.getMonth() + 1).padStart(2, '0')
  const d = String(date.getDate()).padStart(2, '0')
  return `${y}-${m}-${d}`
}

/**
 * Convert a Gregorian date to Hijri.
 *
 * PRIMARY: Uses the Intl.DateTimeFormat API with the 'islamic-umalqura'
 * calendar, which is the standard used in Saudi Arabia and most Islamic
 * apps. This is accurate to the real Islamic date.
 *
 * FALLBACK: If the Intl API doesn't support the islamic-umalqura calendar
 * (very old WebView), falls back to the tabular algorithm with a +1 day
 * correction (the tabular method is typically 1 day behind Umm al-Qura).
 *
 * @param {Date} date
 * @returns {{day:number, month:{number:number, en:string, ar:string}, year:number, dateString:string}}
 */
export function gregorianToHijri(date) {
  // --- Try Intl API (accurate Umm al-Qura) ---
  try {
    const formatter = new Intl.DateTimeFormat('en-US-u-ca-islamic-umalqura', {
      day: 'numeric',
      month: 'numeric',
      year: 'numeric'
    })
    const parts = formatter.formatToParts(date)
    let hDay = 1, hMonth = 1, hYear = 1446
    for (const part of parts) {
      if (part.type === 'day') hDay = parseInt(part.value, 10)
      else if (part.type === 'month') hMonth = parseInt(part.value, 10)
      else if (part.type === 'year') hYear = parseInt(part.value, 10)
    }
    const monthIdx = Math.max(0, Math.min(11, hMonth - 1))
    return {
      day: hDay,
      month: {
        number: hMonth,
        en: HIJRI_MONTHS_EN[monthIdx],
        ar: HIJRI_MONTHS_AR[monthIdx]
      },
      year: hYear,
      dateString: `${hDay} ${HIJRI_MONTHS_EN[monthIdx]} ${hYear} AH`
    }
  } catch (e) {
    // --- Fallback: tabular algorithm with +1 day correction ---
    const day = date.getDate()
    const month = date.getMonth() + 1
    const year = date.getFullYear()

    const a = Math.floor((14 - month) / 12)
    const y = year + 4800 - a
    const m = month + 12 * a - 3
    const jd =
      day +
      Math.floor((153 * m + 2) / 5) +
      365 * y +
      Math.floor(y / 4) -
      Math.floor(y / 100) +
      Math.floor(y / 400) -
      32045

    const l1 = jd - 1948440 + 10632
    const n = Math.floor((l1 - 1) / 10631)
    const l2 = l1 - 10631 * n + 354
    const j =
      Math.floor((10985 - l2) / 5316) * Math.floor((50 * l2) / 17719) +
      Math.floor(l2 / 5670) * Math.floor((43 * l2) / 15238)
    const l3 =
      l2 -
      Math.floor((30 - j) / 15) * Math.floor((17719 * j) / 50) -
      Math.floor(j / 16) * Math.floor((15238 * j) / 43) +
      29
    let hijriMonth = Math.floor((24 * l3) / 709)
    let hijriDay = l3 - Math.floor((709 * hijriMonth) / 24)
    const hijriYear = 30 * n + j - 30

    // +1 day correction (tabular is typically 1 day behind Umm al-Qura)
    hijriDay += 1
    // Handle month overflow
    if (hijriDay > 29) {
      hijriDay = 1
      hijriMonth += 1
      if (hijriMonth > 12) {
        hijriMonth = 1
      }
    }

    const monthIdx = Math.max(0, Math.min(11, hijriMonth - 1))
    return {
      day: hijriDay,
      month: {
        number: hijriMonth,
        en: HIJRI_MONTHS_EN[monthIdx],
        ar: HIJRI_MONTHS_AR[monthIdx]
      },
      year: hijriYear,
      dateString: `${hijriDay} ${HIJRI_MONTHS_EN[monthIdx]} ${hijriYear} AH`
    }
  }
}

/**
 * Format a Date as a long Gregorian string, e.g. "Monday, 10 July 2025".
 * @param {Date} date
 * @returns {string}
 */
export function formatGregorian(date = new Date()) {
  const weekday = GREGORIAN_DAYS[date.getDay()]
  const day = date.getDate()
  const month = GREGORIAN_MONTHS[date.getMonth()]
  const year = date.getFullYear()
  return `${weekday}, ${day} ${month} ${year}`
}

/**
 * Get the day-of-year (1-366) for the given date.
 * @param {Date} date
 * @returns {number}
 */
export function getDayOfYear(date = new Date()) {
  const start = new Date(date.getFullYear(), 0, 0)
  const diff =
    date.getTime() -
    start.getTime() +
    (start.getTimezoneOffset() - date.getTimezoneOffset()) * 60 * 1000
  const oneDay = 24 * 60 * 60 * 1000
  return Math.floor(diff / oneDay)
}

/**
 * Compute the number of whole days between two dates (b - a).
 * @param {string|Date} a YYYY-MM-DD or Date
 * @param {string|Date} b YYYY-MM-DD or Date
 * @returns {number}
 */
export function daysBetween(a, b) {
  const da = typeof a === 'string' ? new Date(a + 'T00:00:00') : new Date(a)
  const db = typeof b === 'string' ? new Date(b + 'T00:00:00') : new Date(b)
  const ms = db.getTime() - da.getTime()
  return Math.round(ms / (24 * 60 * 60 * 1000))
}

/**
 * Add (or subtract) days to a date and return a new Date.
 * @param {Date} date
 * @param {number} n
 * @returns {Date}
 */
export function addDays(date, n) {
  const d = new Date(date)
  d.setDate(d.getDate() + n)
  return d
}

export default {
  getTodayKey,
  gregorianToHijri,
  formatGregorian,
  getDayOfYear,
  daysBetween,
  addDays,
  HIJRI_MONTHS_EN,
  HIJRI_MONTHS_AR
}
