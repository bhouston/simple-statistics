/**
 * Calculate Euclidean distance between two points.
 * @param {readonly number[]} left First N-dimensional point.
 * @param {readonly number[]} right Second N-dimensional point.
 * @returns {number} Distance.
 * @requires left.length === right.length
 * @requires left.every((v) => Number.isFinite(v)) && right.every((v) => Number.isFinite(v))
 * @ensures nonnegative: result >= 0
 * @ensures same: implies(forall(0, left.length, (j) => left[j] === right[j]), result === 0)
 */
function euclideanDistance(left, right) {
    let sum = 0;
    /**
     * @invariant 0 <= i && i <= left.length && sum >= 0
     * @invariant implies(forall(0, left.length, (j) => left[j] === right[j]), sum === 0)
     * @decreases left.length - i
     */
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
 * @requires Number.isFinite(a) && Number.isFinite(b)
 * @ensures nonnegative: result >= 0
 * @ensures same: implies(a === b, result === 0)
 */
function squaredDifference(a, b) {
    const diff = a - b;
    /**
     * @assert !Number.isNaN(diff)
     * @assert implies(a === b, diff === 0)
     */
    return diff * diff;
}

export default euclideanDistance;
