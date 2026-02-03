/**
 * Definition of Interval:
 * class Interval {
 *   constructor(start, end) {
 *     this.start = start;
 *     this.end = end;
 *   }
 * }
 */

// const intervals = [{start: 0, end: 30}, {start: 5, end: 10}, {start: 15, end: 20}];
// const intervals = [{start: 5, end: 8}, {start: 9, end: 15}];
// const intervals = [{start: 5, end: 10}, {start: 0, end: 4}];
// const intervals = [{start: 1, end: 5}, {start: 1, end: 3}];
// const intervals = [{start: 5, end: 10}, {start: 7, end: 8}, {start: 0, end: 4}];
const intervals = [
  { start: 0, end: 4 },
  { start: 5, end: 10 },
  { start: 3, end: 6 },
];

class Solution {
  /**
   * @param {Interval[]} intervals
   * @returns {boolean}
   */
  canAttendMeetings(intervals) {
    const sortedIntervals = intervals.sort((a, b) => a.start - b.start);

    for (let i = 1; i < sortedIntervals.length; i++) {
      if (sortedIntervals[i].start < sortedIntervals[i - 1].end) {
        return false;
      }
    }

    return true;
  }
}

const solution = new Solution();

console.log(solution.canAttendMeetings(intervals));
