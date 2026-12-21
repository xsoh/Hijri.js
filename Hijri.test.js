const { describe, expect, it } = require('bun:test');
const fs = require('fs');
const vm = require('vm');

const code = fs.readFileSync(__dirname + '/Hijri.js', 'utf8');
const ctx = {};
vm.runInNewContext(code + '\nthis.HijriJS = HijriJS;', ctx);
const { HijriJS } = ctx;

describe('HijriJS.hijriToGregorian', () => {
  it('converts valid Hijri dates to a valid Date', () => {
    const res = HijriJS.hijriToGregorian(1446, 1, 1);
    expect(Number.isNaN(res.getTime())).toBe(false);
    expect(res.getFullYear()).toBe(2024);
  });

  it('returns "Error Input" when year, month, or day is NaN', () => {
    expect(HijriJS.hijriToGregorian('abc', 1, 1)).toBe('Error Input');
    expect(HijriJS.hijriToGregorian(1446, 'xyz', 1)).toBe('Error Input');
    expect(HijriJS.hijriToGregorian(1446, 1, undefined)).toBe('Error Input');
  });
});
