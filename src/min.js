/**
 * The min is the lowest number in the array.
 * This runs in `O(n)`, linear time, with respect to the length of the array.
 *
 * If any value is `NaN`, the result is `NaN`, wherever that value appears.
 *
 * @param {readonly number[]} x sample of one or more data points
 * @throws {Error} if the length of x is less than one
 * @returns {number} minimum value
 * @ensures nan: implies(x.some((v) => Number.isNaN(v)), Number.isNaN(result))
 * @ensures bound: x.every((v) => !(result > v))
 * @ensures member: implies(!Number.isNaN(result), x.some((v) => v === result))
 * @example
 * min([1, 5, -10, 100, 2]); // => -10
 */
function min(x) {
    if (x.length === 0) {
        throw new Error("min requires at least one data point");
    }

    let value = x[0];
    /**
     * @invariant 1 <= i && i <= x.length
     * @invariant forall(0, i, (j) => !(value > x[j]))
     * @invariant exists(0, i, (j) => Object.is(x[j], value))
     * @invariant forall(1, i, (j) => !Number.isNaN(x[j]))
     * @invariant Number.isNaN(value) === Number.isNaN(x[0])
     * @decreases x.length - i
     */
    for (let i = 1; i < x.length; i++) {
        if (Number.isNaN(x[i])) {
            return Number.NaN;
        }
        if (x[i] < value) {
            value = x[i];
        }
    }
    return value;
}

export default min;
