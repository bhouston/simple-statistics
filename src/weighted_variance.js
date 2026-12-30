import validateWeightedInput from "./validate_weighted_input.js";
import weightedMean from "./weighted_mean.js";

/**
 * The [weighted variance](https://en.wikipedia.org/wiki/Weighted_arithmetic_mean#Weighted_sample_variance)
 * is the average weighted squared deviation from the weighted mean.
 *
 * This is a population weighted variance: see the `variance` method for the
 * unweighted population variance.
 *
 * @param {Array<number>} x population of one or more data points
 * @param {Array<number>} weights non-negative weights for each data point
 * @throws {Error} if x is empty, weights is a different length than x, all weights are zero, or a weight is negative
 * @returns {number} weighted variance
 * @example
 * weightedVariance([2, 4, 4, 4, 5, 5, 7, 9], [1, 1, 1, 1, 1, 1, 1, 1]); // => 4
 */
function weightedVariance(x, weights) {
    const totalWeight = validateWeightedInput(x, weights, "weightedVariance");
    const mean = weightedMean(x, weights);

    return weightedSquares(x, weights, mean) / totalWeight;
}

/**
 * Sum the squared deviations from the mean times their weights.
 *
 * @private
 * @param {readonly number[]} x
 * @param {readonly number[]} weights
 * @param {number} mean
 * @returns {number}
 * @requires x.length === weights.length && Math.abs(mean) <= 1e100
 * @requires x.every((v) => Math.abs(v) <= 1e100) && weights.every((w) => 0 <= w && w <= 1e100)
 * @ensures constant: implies(x.every((v) => v === mean), result === 0)
 * @ensures unit: implies(x.length === 1 && x[0] === 1 && weights[0] === 1 && mean === 0, result === 1)
 */
function weightedSquares(x, weights, mean) {
    let weightedSumSquaredDeviations = 0;

    /**
     * @invariant 0 <= i && i <= x.length
     * @invariant implies(i === 0, weightedSumSquaredDeviations === 0)
     * @invariant implies(i === 1 && x[0] === 1 && weights[0] === 1 && mean === 0, weightedSumSquaredDeviations === 1)
     * @invariant implies(x.every((v) => v === mean), weightedSumSquaredDeviations === 0)
     * @decreases x.length - i
     */
    for (let i = 0; i < x.length; i++) {
        weightedSumSquaredDeviations += weightedSquare(x[i], weights[i], mean);
    }

    return weightedSumSquaredDeviations;
}

/**
 * Square a deviation from the mean and multiply it by the weight.
 *
 * @private
 * @param {number} value
 * @param {number} weight
 * @param {number} mean
 * @returns {number}
 * @requires Math.abs(value) <= 1e100 && Math.abs(mean) <= 1e100 && 0 <= weight && weight <= 1e100
 * @ensures constant: implies(value === mean, result === 0)
 * @ensures unit: implies(value === 1 && weight === 1 && mean === 0, result === 1)
 */
function weightedSquare(value, weight, mean) {
    const deviation = value - mean;
    /** @assert implies(value === mean, deviation === 0) */
    return weight * deviation * deviation;
}

export default weightedVariance;
