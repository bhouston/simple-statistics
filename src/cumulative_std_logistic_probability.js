/**
 * **[Logistic Cumulative Distribution Function](https://en.wikipedia.org/wiki/Logistic_distribution)**
 *
 * @param {number} x
 * @returns {number} cumulative standard logistic probability
 * @requires !Number.isNaN(x)
 * @ensures probability: 0 <= result && result <= 1
 * @ensures center: implies(x === 0, result === 0.5)
 * @ensures upperHalf: implies(x >= 0, result >= 0.5)
 */
function cumulativeStdLogisticProbability(x) {
    const reciprocalOdds = Math.exp(-x);
    /**
     * @assert reciprocalOdds + 1 >= 1
     * @assert implies(x >= 0, reciprocalOdds + 1 <= 2)
     * @assert 1 / (reciprocalOdds + 1) <= 1
     */
    return 1 / (reciprocalOdds + 1);
}

export default cumulativeStdLogisticProbability;
