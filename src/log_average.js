/**
 * The [log average](https://en.wikipedia.org/wiki/https://en.wikipedia.org/wiki/Geometric_mean#Relationship_with_logarithms)
 * is an equivalent way of computing the geometric mean of an array suitable for large or small products.
 *
 * It's found by calculating the average logarithm of the elements and exponentiating.
 *
 * @param {readonly number[]} x sample of one or more data points
 * @returns {number} geometric mean
 * @throws {Error} if x is empty
 * @throws {Error} if x contains a negative number
 * @requires x.length <= 1000000
 * @requires x.every((v) => Number.isFinite(v))
 * @requires x.every((v) => v <= 1) || x.every((v) => v >= 1)
 * @ensures valid: x.length > 0 && x.every((v) => v >= 0)
 * @ensures nonnegative: result >= 0
 * @ensures ones: implies(x.every((v) => v === 1), result === 1)
 */
function logAverage(x) {
    if (x.length === 0) {
        throw new Error("logAverage requires at least one data point");
    }
    let value = 0;
    /**
     * @invariant 0 <= i && i <= x.length
     * @invariant !Number.isNaN(value)
     * @invariant implies(x.every((v) => v <= 1), value <= 0) && implies(x.every((v) => v >= 1), value >= 0)
     * @invariant forall(0, i, (j) => x[j] >= 0)
     * @decreases x.length - i
     */
    for (let i = 0; i < x.length; i++) {
        if (x[i] < 0) {
            throw new Error(
                "logAverage requires only non-negative numbers as input"
            );
        }
        const term = Math.log(x[i]);
        /** @assert term <= 1000 */
        value += term;
    }
    const average = value / x.length;
    /**
     * @assert !Number.isNaN(average)
     * @assert implies(value === 0, average === 0)
     */
    return Math.exp(average);
}

export default logAverage;
