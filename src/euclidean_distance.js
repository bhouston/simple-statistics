/**
 * Calculate Euclidean distance between two points.
 * @param {readonly number[]} left First N-dimensional point.
 * @param {readonly number[]} right Second N-dimensional point.
 * @returns {number} Distance.
 * @requires left.length === right.length
 * @requires left.every((v) => Number.isFinite(v)) && right.every((v) => Number.isFinite(v))
 * @ensures nonnegative: result >= 0
 * @ensures same: implies(forall(0, left.length, (j) => left[j] === right[j]), result === 0)
 * @ensures unit: implies(left.length === 1 && left[0] === 1 && right[0] === 0, result === 1)
 */
function euclideanDistance(left, right) {
    let sum = 0;
    /**
     * @invariant 0 <= i && i <= left.length && sum >= 0
     * @invariant implies(i === 0, sum === 0)
     * @invariant implies(i === 1 && left[0] === 1 && right[0] === 0, sum === 1)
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

export default euclideanDistance;
