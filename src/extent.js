/**
 * This computes the minimum & maximum number in an array.
 *
 * This runs in `O(n)`, linear time, with respect to the length of the array.
 *
 * If any value is `NaN`, both bounds are `NaN`, wherever that value appears.
 *
 * @param {readonly number[]} x sample of one or more data points
 * @returns {readonly number[]} minimum & maximum value
 * @throws {Error} if the length of x is less than one
 * @ensures pair: result.length === 2
 * @ensures nan: x.some((v) => Number.isNaN(v)) === Number.isNaN(result[0]) && Number.isNaN(result[0]) === Number.isNaN(result[1])
 * @ensures lower: x.every((v) => !(result[0] > v))
 * @ensures upper: x.every((v) => !(result[1] < v))
 * @ensures members: implies(!Number.isNaN(result[0]), x.some((v) => v === result[0]) && x.some((v) => v === result[1]))
 * @example
 * extent([1, 2, 3, 4]);
 * // => [1, 4]
 */
function extent(x) {
    if (x.length === 0) {
        throw new Error("extent requires at least one data point");
    }

    let min = x[0];
    let max = x[0];
    /**
     * @invariant 1 <= i && i <= x.length
     * @invariant forall(0, i, (j) => !(min > x[j]) && !(max < x[j]))
     * @invariant exists(0, i, (j) => Object.is(x[j], min))
     * @invariant exists(0, i, (j) => Object.is(x[j], max))
     * @invariant forall(1, i, (j) => !Number.isNaN(x[j]))
     * @invariant Number.isNaN(min) === Number.isNaN(x[0]) && Number.isNaN(max) === Number.isNaN(x[0])
     * @decreases x.length - i
     */
    for (let i = 1; i < x.length; i++) {
        if (Number.isNaN(x[i])) {
            return [Number.NaN, Number.NaN];
        }
        if (x[i] > max) {
            max = x[i];
        }
        if (x[i] < min) {
            min = x[i];
        }
    }
    return [min, max];
}

export default extent;
