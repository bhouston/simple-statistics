import epsilon from "./epsilon.js";
import inverseErrorFunction from "./inverse_error_function.js";

/**
 * The [Probit](http://en.wikipedia.org/wiki/Probit)
 * is the inverse of cumulativeStdNormalProbability(),
 * and is also known as the normal quantile function.
 *
 * It returns the number of standard deviations from the mean
 * where the p'th quantile of values can be found in a normal distribution.
 * So, for example, probit(0.5 + 0.6827/2) ≈ 1 because 68.27% of values are
 * normally found within 1 standard deviation above or below the mean.
 *
 * @param {number} p
 * @returns {number} probit
 */
function probit(p) {
    return Math.sqrt(2) * inverseErrorFunction(2 * inside(p, epsilon) - 1);
}

/**
 * Move a probability of zero or one inside the range.
 *
 * @private
 * @param {number} p
 * @param {number} margin distance from the ends
 * @returns {number} probability
 * @requires 0 <= p && p <= 1 && 0 < margin && margin <= 0.5 && 1 - margin < 1
 * @ensures inside: 0 < result && result < 1
 * @ensures unchanged: implies(0 < p && p < 1, result === p)
 */
function inside(p, margin) {
    if (p === 0) {
        return margin;
    } else if (p >= 1) {
        return 1 - margin;
    }
    return p;
}

export default probit;
