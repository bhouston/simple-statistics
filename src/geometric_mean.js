/**
 * The [Geometric Mean](https://en.wikipedia.org/wiki/Geometric_mean) is
 * a mean function that is more useful for numbers in different
 * ranges.
 *
 * This is the nth root of the input numbers multiplied by each other.
 *
 * The geometric mean is often useful for
 * **[proportional growth](https://en.wikipedia.org/wiki/Geometric_mean#Proportional_growth)**: given
 * growth rates for multiple years, like _80%, 16.66% and 42.85%_, a simple
 * mean will incorrectly estimate an average growth rate, whereas a geometric
 * mean will correctly estimate a growth rate that, over those years,
 * will yield the same end value.
 *
 * This runs in `O(n)`, linear time, with respect to the length of the array.
 *
 * @param {readonly number[]} x sample of one or more data points
 * @returns {number} geometric mean
 * @throws {Error} if x is empty
 * @throws {Error} if x contains a negative number
 * @requires x.length <= 1000000
 * @requires x.every((v) => Number.isFinite(v) && v !== 0)
 * @ensures valid: x.length > 0 && x.every((v) => v >= 0)
 * @ensures nonnegative: result >= 0
 * @example
 * var growthRates = [1.80, 1.166666, 1.428571];
 * var averageGrowth = ss.geometricMean(growthRates);
 * var averageGrowthRates = [averageGrowth, averageGrowth, averageGrowth];
 * var startingValue = 10;
 * var startingValueMean = 10;
 * growthRates.forEach(function(rate) {
 *   startingValue *= rate;
 * });
 * averageGrowthRates.forEach(function(rate) {
 *   startingValueMean *= rate;
 * });
 * startingValueMean === startingValue;
 */
function geometricMean(x) {
    if (x.length === 0) {
        throw new Error("geometricMean requires at least one data point");
    }

    // the starting value.
    let value = 1;

    /**
     * @invariant 0 <= i && i <= x.length
     * @invariant value >= 0
     * @invariant forall(0, i, (j) => x[j] >= 0)
     * @decreases x.length - i
     */
    for (let i = 0; i < x.length; i++) {
        // the geometric mean is only valid for positive numbers
        if (x[i] < 0) {
            throw new Error(
                "geometricMean requires only non-negative numbers as input"
            );
        }

        // repeatedly multiply the value by each number
        value = multiply(value, x[i]);
    }

    return rootOf(value, x.length);
}

/**
 * Multiply the running product by the next number.
 *
 * @private
 * @param {number} product
 * @param {number} factor
 * @returns {number}
 * @requires product >= 0 && factor > 0 && Number.isFinite(factor)
 * @ensures nonnegative: result >= 0
 * @ensures one: implies(product === 1 && factor === 1, result === 1)
 * @ensures double: implies(product === 2 && factor === 3, result === 6)
 */
function multiply(product, factor) {
    return product * factor;
}

/**
 * Take a root of a product.
 *
 * @private
 * @param {number} product
 * @param {number} count which root to take
 * @returns {number}
 * @requires product >= 0 && 1 <= count && count <= 1000000
 * @ensures nonnegative: result >= 0
 */
function rootOf(product, count) {
    return Math.pow(product, 1 / count);
}

export default geometricMean;
