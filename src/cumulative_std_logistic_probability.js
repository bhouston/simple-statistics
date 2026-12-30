/**
 * **[Logistic Cumulative Distribution Function](https://en.wikipedia.org/wiki/Logistic_distribution)**
 *
 * @param {number} x
 * @returns {number} cumulative standard logistic probability
 */
function cumulativeStdLogisticProbability(x) {
    const reciprocalOdds = Math.exp(-x);
    return 1 / (reciprocalOdds + 1);
}

export default cumulativeStdLogisticProbability;
