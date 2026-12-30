/**
 * The simple [sum](https://en.wikipedia.org/wiki/Summation) of an array
 * is the result of adding all numbers together, starting from zero.
 *
 * This runs in `O(n)`, linear time, with respect to the length of the array.
 *
 * @param {readonly number[]} x input
 * @return {number} sum of all input numbers
 * @ensures empty: implies(x.length === 0, result === 0)
 * @ensures single: implies(x.length === 1, result === x[0] || Number.isNaN(x[0]))
 * @ensures nonnegative: implies(x.every((v) => v >= 0), result >= 0)
 * @ensures nan: implies(x.some((v) => Number.isNaN(v)), Number.isNaN(result))
 * @example
 * sumSimple([1, 2, 3]); // => 6
 */
function sumSimple(x) {
    let value = 0;
    /**
     * @invariant 0 <= i && i <= x.length
     * @invariant implies(i === 0, value === 0)
     * @invariant implies(i === 1, value === x[0] || Number.isNaN(x[0]))
     * @invariant implies(forall(0, i, (j) => x[j] >= 0), value >= 0)
     * @invariant implies(exists(0, i, (j) => Number.isNaN(x[j])), Number.isNaN(value))
     * @decreases x.length - i
     */
    for (let i = 0; i < x.length; i++) {
        if (typeof x[i] !== "number") {
            return Number.NaN;
        }
        value += x[i];
    }
    return value;
}

export default sumSimple;
