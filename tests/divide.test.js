import divide from '../src/divide'

test("Whole number division", () => {
    expect(divide(63,9)).toBe(7)
    expect(divide(10,5)).toBe(2)
    expect(divide(10,0)).toBe(undefined)
});

test("Decimal number division", () => {
    expect(divide(15,2)).toBe(15/2)
    expect(divide(2,3)).toBe(2/3)
    expect(divide(4.95,2.30)).toBe(4.95/2.3)
});

test("Negative test cases", () => {
    expect(divide("one","two")).toBe(NaN)
    expect(divide(null,null)).toBe(NaN)
    expect(divide("one",null)).toBe(NaN)
    expect(divide(null,"three")).toBe(NaN)
});
