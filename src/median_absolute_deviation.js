import median from "./median.js";

/**
 * The [Median Absolute Deviation](http://en.wikipedia.org/wiki/Median_absolute_deviation) is
 * a robust measure of statistical
 * dispersion. It is more resilient to outliers than the standard deviation.
 *
 * @param {Array<number>} x input array
 * @returns {number} median absolute deviation
 * @example
 * medianAbsoluteDeviation([1, 1, 2, 2, 4, 6, 9]); // => 1
 */
function medianAbsoluteDeviation(x) {
    const medianValue = median(x);

    // Find the median value of the absolute deviations from the median
    return median(absoluteDeviations(x, medianValue));
}

/**
 * Make a list of absolute deviations from a value.
 *
 * @private
 * @param {readonly number[]} x
 * @param {number} center
 * @returns {number[]} absolute deviations
 * @requires Number.isFinite(center) && x.every((v) => Number.isFinite(v))
 * @ensures length: result.length === x.length
 * @ensures nonnegative: result.every((v) => v >= 0)
 * @ensures same: implies(x.every((v) => v === center), result.every((v) => v === 0))
 * @ensures unit: implies(center === 0 && x.every((v) => v === 1), result.every((v) => v === 1))
 */
function absoluteDeviations(x, center) {
    /** @type {number[]} */
    const deviations = [];
    /**
     * @invariant 0 <= i && i <= x.length && deviations.length === i
     * @invariant deviations.every((v) => v >= 0)
     * @invariant implies(x.every((v) => v === center), deviations.every((v) => v === 0))
     * @invariant implies(center === 0 && x.every((v) => v === 1), deviations.every((v) => v === 1))
     * @decreases x.length - i
     */
    for (let i = 0; i < x.length; i++) {
        deviations.push(absoluteDeviation(x[i], center));
    }
    return deviations;
}

/**
 * The distance of a value from the center.
 *
 * @private
 * @param {number} value
 * @param {number} center
 * @returns {number}
 * @requires Number.isFinite(value) && Number.isFinite(center)
 * @ensures nonnegative: result >= 0
 * @ensures same: implies(value === center, result === 0)
 * @ensures unit: implies(value === 1 && center === 0, result === 1)
 */
function absoluteDeviation(value, center) {
    return Math.abs(value - center);
}

export default medianAbsoluteDeviation;
