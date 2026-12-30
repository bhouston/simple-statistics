/**
 * When removing a value from a list, one does not have to necessary
 * recompute the mean of the list in linear time. They can instead use
 * this function to compute the new mean by providing the current mean,
 * the number of elements in the list that produced it and the value to remove.
 *
 * @since 3.0.0
 * @param {number} mean current mean
 * @param {number} n number of items in the list
 * @param {number} value the value to remove
 * @returns {number} the new mean
 * @requires Math.abs(mean) <= 1e100 && Math.abs(value) <= 1e100 && 2 <= n && n <= 1000000000
 * @ensures zeros: implies(mean === 0 && value === 0, result === 0)
 * @ensures example: implies(mean === 20.5 && n === 6 && value === 53, result === 14)
 *
 * @example
 * subtractFromMean(20.5, 6, 53); // => 14
 */
function subtractFromMean(mean, n, value) {
    /**
     * @assert implies(mean === 0, mean * n === 0)
     * @assert implies(mean === 0 && value === 0, mean * n - value === 0)
     * @assert 1 <= n - 1 && n - 1 <= 1000000000
     */
    return (mean * n - value) / (n - 1);
}

export default subtractFromMean;
