import isArrayLike from "../src/isArrayLike.js"

describe("array-like values", () => {
    test("array", () => {
        expect(isArrayLike([1, 2, 3])).toBeTrue();
    });

    test("empty string", () => {
        expect(isArrayLike("")).toBeTrue();
    });

    test("array-like object", () => {
        const arrayLikeObject = {
            length: 3
        }
        expect(isArrayLike(arrayLikeObject)).toBeTrue();
    });
});

describe("not array-like values", () => {
    test("null", () => {
        expect(isArrayLike(null)).toBeFalse();
    });

    test("function", () => {
        const func = function(x) {
            return x * 2;
        };
        expect(isArrayLike(func)).toBeFalse();
    });

    test("object", () => {
        expect(isArrayLike({})).toBeFalse();
    });

    test("negative length", () => {
        const negativeLengthObject = {
            length: -1
        }
        expect(isArrayLike(negativeLengthObject)).toBeFalse();
    });

    test("too large length", () => {
        const largeLengthObject = {
            length: Number.MAX_SAFE_INTEGER + 1
        }
        expect(isArrayLike(largeLengthObject)).toBeFalse();
    });

    test("non-integer length", () => {
        const nonIntegerLengthObject = {
            length: 2.5
        }
        expect(isArrayLike(nonIntegerLengthObject)).toBeFalse();
    });
});