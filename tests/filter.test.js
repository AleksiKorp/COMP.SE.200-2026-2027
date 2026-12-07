import filter from '../src/filter'

const products = [
    {'name': 'apple', 'price': 20, 'isEdible': true },
    {'name': 'computer', 'price': 400, 'isEdible': false },
    {'name': 'car', 'price': 2000, 'isEdible': false },
    {'name': 'bread', 'price': 5, 'isEdible': true },
    {'name': 'notebook', 'price': 15, 'isEdible': false },
    {'name': 'plane', 'price': 4000, 'isEdible': false },
    {'name': 'mango', 'price': 9, 'isEdible': true },
    {'name': 'banana', 'price': 3, 'isEdible': true },
    {'name': 'cake', 'price': 40, 'isEdible': true },
];

const nums = [2, 10, 13, 15, 7, 4]

test("Basic number array", () => {
    expect(filter(nums, (item) => item % 2 === 0)).toEqual([2, 10, 4]);
});

test("Array is empty", () => {
    expect(filter([], (item) => item % 2 === 0)).toEqual([]);
});

test("Array is null", () => {
    expect(filter(null, (item) => item === 2)).toEqual([]);
});

test("Single unit array", () => {
    expect(filter([50], (item) => item % 2 === 0)).toEqual([50]);
});

test("Incompatible predicate", () => {
    expect(filter(nums, (({ edible }) => edible))).toEqual([]);
});

test("Input not an array", () => {
    expect(filter(50, (item) => item % 2 === 0)).toEqual([]);
});

test("String input", () => {
    expect(filter("20, 40, 50", (item) => item === '0')).toEqual(['0', '0', '0']);
});

test("Bigger array input", () => {
    expect(filter(products, (item) => item.isEdible)).toEqual([
        {'name': 'apple', 'price': 20, 'isEdible': true },
        {'name': 'bread', 'price': 5, 'isEdible': true },
        {'name': 'mango', 'price': 9, 'isEdible': true },
        {'name': 'banana', 'price': 3, 'isEdible': true },
        {'name': 'cake', 'price': 40, 'isEdible': true }
    ]);
});

test("Bigger array input with multiple predicates", () => {
    expect(filter(products, (item) => (!item.isEdible && item.price < 500))).toEqual([
        {'name': 'computer', 'price': 400, 'isEdible': false },
        {'name': 'notebook', 'price': 15, 'isEdible': false },
    ]);
});
