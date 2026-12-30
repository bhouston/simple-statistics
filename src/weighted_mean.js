import validateWeightedInput from "./validate_weighted_input.js";

/**
 * The [weighted mean](https://en.wikipedia.org/wiki/Weighted_arithmetic_mean),
 * _also known as weighted average_, is the sum of each value multiplied by its
 * weight, divided by the total weight.
 *
 * The weighted values are accumulated with the same
 * [Kahan-Babuska](https://pdfs.semanticscholar.org/1760/7d467cda1d0277ad272deb2113533131dc09.pdf)
 * correction that {@link sum} uses, so that terms which cancel do not lose
 * precision. The correction is applied in a single pass, without building an
 * intermediate array.
 *
 * This runs in `O(n)`, linear time, with respect to the length of the array.
 *
 * @param {Array<number>} x sample of one or more data points
 * @param {Array<number>} weights non-negative weights for each data point
 * @throws {Error} if x is empty, weights is a different length than x, all weights are zero, or a weight is negative
 * @returns {number} weighted mean
 * @example
 * weightedMean([80, 90, 100], [1, 1, 2]); // => 92.5
 */
function weightedMean(x, weights) {
    const totalWeight = validateWeightedInput(x, weights, "weightedMean");

    return weightedSum(x, weights) / totalWeight;
}

/**
 * Sum the values times their weights with a correction for rounding.
 *
 * @private
 * @param {readonly number[]} x
 * @param {readonly number[]} weights
 * @returns {number} weighted sum
 * @requires x.length === weights.length && x.length > 0
 * @ensures single: implies(x.length === 1, result === x[0] * weights[0] || Number.isNaN(x[0] * weights[0]))
 * @ensures nan: implies(x.some((v) => Number.isNaN(v)), Number.isNaN(result))
 */
function weightedSum(x, weights) {
    let total = x[0] * weights[0];
    let correction = 0;
    let transition;
    let value;

    /**
     * @invariant 1 <= i && i <= x.length
     * @invariant implies(i === 1, Object.is(total, x[0] * weights[0]) && correction === 0)
     * @invariant implies(exists(0, i, (j) => Number.isNaN(x[j])), Number.isNaN(total))
     * @decreases x.length - i
     */
    for (let i = 1; i < x.length; i++) {
        value = x[i] * weights[i];
        transition = total + value;

        if (Math.abs(total) >= Math.abs(value)) {
            correction += total - transition + value;
        } else {
            correction += value - transition + total;
        }

        total = transition;
    }

    return total + correction;
}

export default weightedMean;
