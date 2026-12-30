/**
 * The [root mean square](https://en.wikipedia.org/wiki/Root_mean_square)
 * computed by scaling, which is an equivalent way of computing
 * `rootMeanSquare` suitable for values whose squares leave floating point
 * range.
 *
 * `rootMeanSquare` sums the squares directly, so it returns `Infinity` once
 * a value exceeds about 1e154 and `0` once every value falls below about
 * 1e-162. This function divides through by the largest magnitude first, so
 * the squares it sums are all at most one.
 *
 * It runs in `O(n)`, linear time, with respect to the length of the array,
 * in two passes rather than one.
 *
 * @param {readonly number[]} x a sample of one or more data points
 * @returns {number} root mean square
 * @throws {Error} if x is empty
 * @requires x.length <= 1000000 && x.every((v) => Number.isFinite(v))
 * @ensures valid: x.length > 0
 * @ensures nonnegative: result >= 0
 * @ensures zeros: implies(x.every((v) => v === 0), result === 0)
 * @ensures one: implies(x.length === 1 && x[0] === 1, result === 1)
 * @example
 * scaledRootMeanSquare([-1, 1, -1, 1]); // => 1
 * scaledRootMeanSquare([1e200, 2e200, 3e200]); // => 2.1602468994692866e+200
 */
function scaledRootMeanSquare(x) {
    if (x.length === 0) {
        throw new Error(
            "scaledRootMeanSquare requires at least one data point"
        );
    }

    let max = 0;
    /**
     * @invariant 0 <= i && i <= x.length && 0 <= max && Number.isFinite(max)
     * @invariant implies(i === 0, max === 0)
     * @invariant implies(i === 1 && x[0] === 1, max === 1)
     * @invariant implies(x.every((v) => v === 0), max === 0)
     * @decreases x.length - i
     */
    for (let i = 0; i < x.length; i++) {
        const magnitude = Math.abs(x[i]);
        max = Math.max(max, magnitude);
    }

    // Every value is zero, and the division below would be 0 / 0.
    if (max === 0) {
        return 0;
    }

    // An infinite or missing largest value cannot be scaled away, and
    // dividing by it would turn the result into NaN. Report it as
    // `rootMeanSquare` does.
    if (!Number.isFinite(max)) {
        return max;
    }

    let sumOfSquares = 0;
    /**
     * @invariant 0 <= i && i <= x.length && sumOfSquares >= 0
     * @invariant implies(i === 0, sumOfSquares === 0)
     * @invariant implies(i === 1 && x[0] === 1 && max === 1, sumOfSquares === 1)
     * @decreases x.length - i
     */
    for (let i = 0; i < x.length; i++) {
        sumOfSquares += scaledSquare(x[i], max);
    }

    return rescale(rootOfMean(sumOfSquares, x.length), max);
}

/**
 * Square a value after dividing it by the largest magnitude.
 *
 * @private
 * @param {number} value
 * @param {number} max
 * @returns {number} the square
 * @requires Number.isFinite(value) && Number.isFinite(max) && max > 0
 * @ensures nonnegative: result >= 0
 * @ensures one: implies(value === 1 && max === 1, result === 1)
 */
function scaledSquare(value, max) {
    const scaled = value / max;
    return scaled * scaled;
}

/**
 * Take the square root of a mean of squares.
 *
 * @private
 * @param {number} sumOfSquares
 * @param {number} count
 * @returns {number} root of the mean
 * @requires sumOfSquares >= 0 && 1 <= count && count <= 1000000
 * @ensures nonnegative: result >= 0
 * @ensures one: implies(sumOfSquares === 1 && count === 1, result === 1)
 */
function rootOfMean(sumOfSquares, count) {
    const mean = sumOfSquares / count;
    /** @assert mean >= 0 */
    return Math.sqrt(mean);
}

/**
 * Undo the division by the largest magnitude.
 *
 * @private
 * @param {number} root
 * @param {number} max
 * @returns {number}
 * @requires root >= 0 && max > 0 && Number.isFinite(max)
 * @ensures nonnegative: result >= 0
 * @ensures one: implies(root === 1 && max === 1, result === 1)
 */
function rescale(root, max) {
    return max * root;
}

export default scaledRootMeanSquare;
