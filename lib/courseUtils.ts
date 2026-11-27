import { Booking } from './types';

/**
 * Normalizes course name to a standard key for consistent matching across components.
 */
export function normalizeCourseName(name?: string): string {
  if (!name) return 'orca cubs';
  const s = name.toLowerCase().trim();
  if (s.includes('adult')) return 'flip adult';
  if (s.includes('flip')) return 'orca flip';
  if (s.includes('cubs')) return 'orca cubs';
  if (s.includes('mega')) return 'mega orca';
  if (s.includes('private')) return 'private orca';
  return s.replace(/^orca\s+/, '').replace(/\d+$/, '').trim();
}

/**
 * Checks if two course names refer to the same course.
 */
export function isSameCourse(courseA?: string, courseB?: string): boolean {
  if (!courseA || !courseB) return false;
  if (courseA.toLowerCase().trim() === courseB.toLowerCase().trim()) return true;
  return normalizeCourseName(courseA) === normalizeCourseName(courseB);
}

/**
 * Normalizes time slot string (handles colons, dots, single digit hours, and course-specific variations).
 */
export function normalizeTimeSlot(time?: string, courseName?: string): string {
  if (!time) return '';
  let s = time.trim().replace(/:/g, '.').replace(/^(\d)\./, '0$1.');
  const c = normalizeCourseName(courseName);
  if (c === 'mega orca') {
    if (s.startsWith('10')) return '10.30-12.30';
    if (s.startsWith('14')) return '14.30-16.30';
    if (s.startsWith('16')) return '16.30-18.30';
  } else if (c === 'orca cubs' || c === 'orca flip') {
    if (s.startsWith('17')) return '17.30-19.00';
  }
  return s;
}

/**
 * Checks if two time slots match, taking into account formatting and course duration.
 */
export function isSameTimeSlot(timeA?: string, timeB?: string, courseName?: string): boolean {
  if (!timeA || !timeB) return false;
  return normalizeTimeSlot(timeA, courseName) === normalizeTimeSlot(timeB, courseName);
}

/**
 * Determines whether a booking matches the given target course and time slot,
 * ensuring cancelled bookings are excluded and both course & time format match.
 */
export function isBookingForSlot(
  booking?: Booking | null,
  targetCourse?: string,
  targetSlot?: string
): boolean {
  if (!booking) return false;
  const status = (booking.status || '').toLowerCase().trim();
  if (status === 'cancelled') return false;
  if (!isSameCourse(booking.course_name, targetCourse)) return false;
  return isSameTimeSlot(booking.time_slot, targetSlot, targetCourse);
}
