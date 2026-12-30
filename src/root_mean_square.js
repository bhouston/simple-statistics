/**
 * The Root Mean Square (RMS) is
 * a mean function used as a measure of the magnitude of a set
 * of numbers, regardless of their sign.
 * This is the square root of the mean of the squares of the
 * input numbers.
 * This runs in `O(n)`, linear time, with respect to the length of the array.
 *
 * @param {readonly number[]} x a sample of one or more data points
 * @returns {number} root mean square
 * @throws {Error} if x is empty
 * @requires x.length <= 1000000 && x.every((v) => !Number.isNaN(v))
 * @ensures nonnegative: x.length > 0 && result >= 0
 * @ensures zeros: implies(x.every((v) => v === 0), result === 0)
 * @example
 * rootMeanSquare([-1, 1, -1, 1]); // => 1
 */
function rootMeanSquare(x) {
    if (x.length === 0) {
        throw new Error("rootMeanSquare requires at least one data point");
    }

    let sumOfSquares = 0;
    /**
     * @invariant 0 <= i && i <= x.length && sumOfSquares >= 0
     * @invariant implies(x.every((v) => v === 0), sumOfSquares === 0)
     * @decreases x.length - i
     */
    for (let i = 0; i < x.length; i++) {
        sumOfSquares += square(x[i]);
    }

    return rootOfMean(sumOfSquares, x.length);
}

/**
 * Square a value.
 *
 * @private
 * @param {number} value
 * @returns {number} the square
 * @requires !Number.isNaN(value)
 * @ensures nonnegative: result >= 0
 * @ensures zero: implies(value === 0, result === 0)
 */
function square(value) {
    return Math.pow(Math.abs(value), 2);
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
 * @ensures zero: implies(sumOfSquares === 0, result === 0)
 * @ensures one: implies(sumOfSquares === 1 && count === 1, result === 1)
 */
function rootOfMean(sumOfSquares, count) {
    const mean = sumOfSquares / count;
    /** @assert mean >= 0 */
    return Math.sqrt(mean);
}

export default rootMeanSquare;
