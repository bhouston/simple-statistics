/**
 * The [Logit](https://en.wikipedia.org/wiki/Logit)
 * is the inverse of cumulativeStdLogisticProbability,
 * and is also known as the logistic quantile function.
 *
 * @param {number} p
 * @returns {number} logit
 * @requires !Number.isNaN(p)
 * @ensures valid: 0 < p && p < 1
 * @ensures half: implies(p === 0.5, result === 0)
 */
function logit(p) {
    if (p <= 0 || p >= 1) {
        throw new Error("p must be strictly between zero and one");
    }
    return Math.log(odds(p));
}

/**
 * The odds of a probability.
 *
 * @private
 * @param {number} p
 * @returns {number} odds
 * @requires 0 < p && p < 1
 * @ensures nonnegative: result >= 0
 * @ensures half: implies(p === 0.5, result === 1)
 */
function odds(p) {
    return p / (1 - p);
}

export default logit;
