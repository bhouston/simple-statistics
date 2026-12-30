/**
 * This is the internal implementation of quantiles: when you know
 * that the order is sorted, you don't need to re-sort it, and the computations
 * are faster.
 *
 * This implements the linear interpolation method (type=7 in R/numpy),
 * which is the default in numpy.percentile and R's quantile.
 *
 * @param {readonly number[]} x sample of one or more data points
 * @param {number} p desired quantile: a number between 0 to 1, inclusive
 * @returns {number} quantile value
 * @throws {Error} if p ix outside of the range from 0 to 1
 * @throws {Error} if x is empty
 * @requires x.length <= 1000000 && !Number.isNaN(p) && x.every((v) => Number.isFinite(v))
 * @ensures valid: x.length > 0 && 0 <= p && p <= 1
 * @ensures first: implies(p === 0, result === x[0])
 * @ensures last: implies(p === 1, result === x[x.length - 1])
 * @ensures constant: implies(x.every((v) => v === x[0]), result === x[0])
 * @example
 * quantileSorted([3, 6, 7, 8, 8, 9, 10, 13, 15, 16, 20], 0.5); // => 9
 */
function quantileSorted(x, p) {
    if (x.length === 0) {
        throw new Error("quantile requires at least one data point.");
    } else if (p < 0 || p > 1) {
        throw new Error("quantiles must be between 0 and 1");
    } else if (p === 1) {
        // If p is 1, directly return the last element
        return x[x.length - 1];
    } else if (p === 0) {
        // If p is 0, directly return the first element
        return x[0];
    }

    // Use (n-1) * p for index, matching numpy's linear method (type=7)
    const last = x.length - 1;
    const idx = position(last, p);
    const lower = lowerIndex(last, p);
    if (idx % 1 !== 0) {
        // If idx is not integer, interpolate linearly between floor and ceil
        return interpolate(x[lower], x[lower + 1], fractionAbove(idx, lower));
    } else {
        // If idx is integer, type=7 returns the value at that index
        return x[lower];
    }
}

/**
 * Find the position of a quantile, which can lie between two indexes.
 *
 * @private
 * @param {number} last the last index
 * @param {number} p
 * @returns {number} position
 * @requires 0 <= last && last <= 1000000 && 0 < p && p < 1
 * @ensures finite: Number.isFinite(result)
 * @ensures zero: implies(last === 0, result === 0)
 */
function position(last, p) {
    return last * p;
}

/**
 * Find how far a position lies above an index.
 *
 * @private
 * @param {number} idx
 * @param {number} lower
 * @returns {number}
 * @requires Number.isFinite(idx) && 0 <= lower && lower <= 1000000
 * @ensures finite: Number.isFinite(result)
 */
function fractionAbove(idx, lower) {
    return idx - lower;
}

/**
 * Find the index at or below the position of a quantile.
 *
 * @private
 * @param {int} last the last index
 * @param {number} p
 * @returns {int} index
 * @requires 0 <= last && last <= 1000000 && 0 < p && p < 1
 * @ensures valid: 0 <= result && result <= last
 * @ensures below: implies(last >= 1, result < last)
 */
function lowerIndex(last, p) {
    return Math.floor(last * p);
}

/**
 * Interpolate between two neighboring values.
 *
 * @private
 * @param {number} lowerValue
 * @param {number} upperValue
 * @param {number} fraction
 * @returns {number}
 * @requires Number.isFinite(lowerValue) && Number.isFinite(upperValue) && Number.isFinite(fraction)
 * @ensures same: implies(lowerValue === upperValue, result === lowerValue)
 */
function interpolate(lowerValue, upperValue, fraction) {
    const difference = upperValue - lowerValue;
    /** @assert implies(lowerValue === upperValue, difference === 0 && fraction * difference === 0) */
    if (
        Number.isFinite(lowerValue) &&
        Number.isFinite(upperValue) &&
        !Number.isFinite(difference)
    ) {
        // Keep ordinary interpolation when subtraction is safe; finite
        // extremes can overflow, so use a weighted average for those cases.
        return lowerValue * (1 - fraction) + upperValue * fraction;
    }
    return lowerValue + fraction * difference;
}

export default quantileSorted;
