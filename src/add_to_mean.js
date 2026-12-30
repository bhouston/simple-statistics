/**
 * When adding a new value to a list, one does not have to necessary
 * recompute the mean of the list in linear time. They can instead use
 * this function to compute the new mean by providing the current mean,
 * the number of elements in the list that produced it and the new
 * value to add.
 *
 * @since 2.5.0
 * @param {number} mean current mean
 * @param {number} n number of items in the list
 * @param {number} newValue the added value
 * @returns {number} the new mean
 * @requires Number.isFinite(mean) && Number.isFinite(newValue) && 0 <= n && n <= 1000000000
 * @ensures unchanged: implies(newValue === mean, result === mean)
 * @ensures example: implies(mean === 14 && n === 5 && newValue === 53, result === 20.5)
 *
 * @example
 * addToMean(14, 5, 53); // => 20.5
 */
function addToMean(mean, n, newValue) {
    /**
     * @assert implies(newValue === mean, newValue - mean === 0)
     * @assert 1 <= n + 1 && n + 1 <= 2000000000
     * @assert implies(newValue === mean, (newValue - mean) / (n + 1) === 0)
     */
    return mean + (newValue - mean) / (n + 1);
}

export default addToMean;
