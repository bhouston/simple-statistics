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
 */
function sumSquaredDeviations(x, meanValue) {
    let sum = 0;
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
 */
function squaredDifference(a, b) {
    const diff = a - b;
    return diff * diff;
}

export default sumNthPowerDeviations;
