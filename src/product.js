/**
 * The [product](https://en.wikipedia.org/wiki/Product_(mathematics)) of an array
 * is the result of multiplying all numbers together, starting using one as the multiplicative identity.
 *
 * This runs in `O(n)`, linear time, with respect to the length of the array.
 *
 * @param {readonly number[]} x input
 * @return {number} product of all input numbers
 * @ensures empty: implies(x.length === 0, result === 1)
 * @ensures nonnegative: implies(x.every((v) => v >= 0), Number.isNaN(result) || result >= 0)
 * @ensures nan: implies(x.some((v) => Number.isNaN(v)), Number.isNaN(result))
 * @example
 * product([1, 2, 3, 4]); // => 24
 */
function product(x) {
    let value = 1;
    /**
     * @invariant 0 <= i && i <= x.length
     * @invariant implies(i === 0, value === 1)
     * @invariant implies(forall(0, i, (j) => x[j] >= 0), Number.isNaN(value) || value >= 0)
     * @invariant implies(exists(0, i, (j) => Number.isNaN(x[j])), Number.isNaN(value))
     * @decreases x.length - i
     */
    for (let i = 0; i < x.length; i++) {
        value *= x[i];
    }
    return value;
}

export default product;
