import {Utils} from './utils';

describe('utils', () => {
  it('formats a timestamp as a datetime-local value in GMT+8', () => {
    expect(Utils.timestampToDatetimeString(Date.UTC(2021, 8, 6, 0, 53)))
      .toBe('2021-09-06T08:53');
  });

  it('uses the calendar year around the week-year boundary', () => {
    expect(Utils.timestampToDatetimeString(Date.UTC(2024, 11, 30, 0, 0)))
      .toBe('2024-12-30T08:00');
  });
});
