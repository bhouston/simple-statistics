/**
 * When combining two lists of values for which one already knows the means,
 * one does not have to necessary recompute the mean of the combined lists in
 * linear time. They can instead use this function to compute the combined
 * mean by providing the mean & number of values of the first list and the mean
 * & number of values of the second list.
 *
 * @since 3.0.0
 * @param {number} mean1 mean of the first list
 * @param {number} n1 number of items in the first list
 * @param {number} mean2 mean of the second list
 * @param {number} n2 number of items in the second list
 * @returns {number} the combined mean
 * @requires Math.abs(mean1) <= 1e100 && Math.abs(mean2) <= 1e100
 * @requires 0 <= n1 && n1 <= 1000000000 && 1 <= n2 && n2 <= 1000000000
 * @ensures zeros: implies(mean1 === 0 && mean2 === 0, result === 0)
 * @ensures example: implies(mean1 === 5 && n1 === 3 && mean2 === 4 && n2 === 3, result === 4.5)
 * @ensures empty: implies(n1 === 0 && mean2 === 0, result === 0)
 *
 * @example
 * combineMeans(5, 3, 4, 3); // => 4.5
 */
function combineMeans(mean1, n1, mean2, n2) {
    /**
     * @assert implies(mean1 === 0, mean1 * n1 === 0)
     * @assert implies(mean2 === 0, mean2 * n2 === 0)
     * @assert implies(mean1 === 0 && mean2 === 0, mean1 * n1 + mean2 * n2 === 0)
     * @assert 1 <= n1 + n2 && n1 + n2 <= 2000000000
     * @assert implies(n1 === 0, mean1 * n1 === 0)
     * @assert implies(n1 === 0 && mean2 === 0, mean1 * n1 + mean2 * n2 === 0)
     */
    return (mean1 * n1 + mean2 * n2) / (n1 + n2);
}

export default combineMeans;
