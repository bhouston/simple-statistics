/**
 * Calculate Euclidean distance between two points.
 * @param {readonly number[]} left First N-dimensional point.
 * @param {readonly number[]} right Second N-dimensional point.
 * @returns {number} Distance.
 */
function euclideanDistance(left, right) {
    let sum = 0;
    for (let i = 0; i < left.length; i++) {
        sum += squaredDifference(left[i], right[i]);
    }
    return Math.sqrt(sum);
}

/**
 * Square the difference between two coordinates.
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

export default euclideanDistance;
