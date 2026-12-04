import toNumber from '../src/toNumber'



test("Regular number", () => {
    expect(toNumber(3.2)).toBe(3.2);
});

test("String number", () => {
    expect(toNumber("459")).toBe(459);
});

test("Not a number", () => {
    expect(toNumber(NaN)).toBe(NaN);
});

test("Binary string", () => {
    expect(toNumber('0b101')).toBe(5);
});

test("Octal string", () => {
    expect(toNumber('0o10')).toBe(8);
});

test("Null test", () => {
    expect(toNumber(null)).toBe(null);
});

test("String test", () => {
    expect(toNumber("Foo")).toBe(NaN);
});

test("Regex", () => {
    expect(toNumber(/hello/i)).toBe(NaN);
});

test("Symbol", () => {
    expect(toNumber(Symbol("Foo"))).toBe(NaN);
});

test('returns 0 from object valueOf', () => {
  const obj = {
    valueOf: () => 0
  };

  expect(toNumber(obj)).toBe(0);
});

