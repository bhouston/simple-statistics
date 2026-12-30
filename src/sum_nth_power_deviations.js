import mean from "./mean.js";

/**
 * The sum of deviations to the Nth power.
 * When n=2 it's the sum of squared deviations.
 * When n=3 it's the sum of cubed deviations.
 *
 * @param {Array<number>} x
 * @param {number} n power
 * @returns {number} sum of nth power deviations
 *
 * @example
 * var input = [1, 2, 3];
 * // since the variance of a set is the mean squared
 * // deviations, we can calculate that with sumNthPowerDeviations:
 * sumNthPowerDeviations(input, 2) / input.length;
 */
function sumNthPowerDeviations(x, n) {
    const meanValue = mean(x);

    // This is an optimization: when n is 2 (we're computing a number squared),
    // multiplying the number by itself is significantly faster than using
    // the Math.pow method.
    if (n === 2) {
        return sumSquaredDeviations(x, meanValue);
    }

    let sum = 0;
    for (let i = 0; i < x.length; i++) {
        sum += Math.pow(x[i] - meanValue, n);
    }

    return sum;
}

/**
 * Sum the squared differences from the mean.
 *
 * @private
 * @param {readonly number[]} x
 * @param {number} meanValue
 * @returns {number} sum of squared deviations
 * @requires Number.isFinite(meanValue) && x.every((v) => Number.isFinite(v))
 * @ensures identical: implies(x.every((v) => v === meanValue), result === 0)
 * @ensures nonnegative: result >= 0
 * @ensures unit: implies(x.length === 1 && x[0] === 1 && meanValue === 0, result === 1)
 */
function sumSquaredDeviations(x, meanValue) {
    let sum = 0;
    /**
     * @invariant 0 <= i && i <= x.length
     * @invariant sum >= 0
     * @invariant implies(i === 0, sum === 0)
     * @invariant implies(i === 1 && x[0] === 1 && meanValue === 0, sum === 1)
     * @invariant implies(x.every((v) => v === meanValue), sum === 0)
     * @decreases x.length - i
     */
    for (let i = 0; i < x.length; i++) {
        sum += squaredDifference(x[i], meanValue);
    }
    return sum;
}

/**
 * Square the difference between two numbers.
 *
 * @private
 * @param {number} a
 * @param {number} b
 * @returns {number} squared difference
 * @requires Number.isFinite(a) && Number.isFinite(b)
 * @ensures nonnegative: result >= 0
 * @ensures same: implies(a === b, result === 0)
 * @ensures unit: implies(a === 1 && b === 0, result === 1)
 */
function squaredDifference(a, b) {
    const diff = a - b;
    /**
     * @assert !Number.isNaN(diff)
     * @assert implies(a === b, diff === 0)
     */
    return diff * diff;
}

export default sumNthPowerDeviations;
