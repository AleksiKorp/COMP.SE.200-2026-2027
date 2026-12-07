import toNumber from '../src/toNumber'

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
    expect(toNumber(null)).toBe(0);
});

test("Regex", () => {
    expect(toNumber(/hello/i)).toBe(NaN);
});

test("Symbol", () => {
    expect(toNumber(Symbol("Foo"))).toBe(NaN);
});

test('Parameter is an object and valueOf is a function', () => {
  const obj = {
    valueOf: () => 0
  };

  expect(toNumber(obj)).toBe(0);
});

test('Parameter is an object but valueOf is not a function', () => {
  const obj = {
    valueOf: 1
  };
  expect(toNumber(obj)).toBe(NaN);
});

