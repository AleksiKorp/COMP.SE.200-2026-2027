import map from '../src/map'

const square = function (n) {
    return n * n;
};

describe("valid inputs", () => {
    test("array of numbers", () => {
        expect(map([1, 2, 3], square)).toEqual([1, 4, 9]);
    });

    test("empty array", () => {
        expect(map([], square)).toEqual([]);
    });

    // testing array-like input out of curiosity
    test("string", () => {
        const a = function (c) {
            return "a";
        };
        expect(map("abc", a)).toEqual(["a", "a", "a"]);
    });
});

describe("invalid inputs", () => {
    // intended behavior based on function code
    test("null", () => {
        expect(map(null, square)).toEqual([]);
    });

    // error or empty array are both reasonable behaviors
    // empty array is chosen as correct behavior based on function implementation
    test("undefined", () => {
        expect(map(undefined, square)).toEqual([]);
    });

    test("number", () => {
        expect(map(123, square)).toEqual([]);
    });

    test("invalid function", () => {
        expect(() =>map([1, 2, 3], 5)).toThrow();
    });
});

describe("modification scope", () => {
    // testing if the function modifies original objects
    // modifying objects is likely the wanted behavior
    test("array of objects", () => {
        const person = { name: "John", age: 30 };
        const birthday = function (p) {
            p.age += 1;
            return p;
        };
        const olderPerson = map([person], birthday)[0];
        expect(olderPerson.age).toBe(31);
        expect(person.age).toBe(31);
    });
});
