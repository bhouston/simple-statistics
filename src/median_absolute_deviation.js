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
 */
function absoluteDeviations(x, center) {
    /** @type {number[]} */
    const deviations = [];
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
 */
function absoluteDeviation(value, center) {
    return Math.abs(value - center);
}

export default medianAbsoluteDeviation;
