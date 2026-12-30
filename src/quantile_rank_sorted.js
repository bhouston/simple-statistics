/* eslint no-bitwise: 0 */

/**
 * This function returns the quantile in which one would find the given value in
 * the given array. With a sorted array, leveraging binary search, we can find
 * this information in logarithmic time.
 *
 * @param {readonly number[]} x input
 * @param {number} value the value for which to find the quantile rank
 * @returns {number} the quantile rank
 * @throws {Error} if x is empty
 * @requires x.length <= 1000000 && !Number.isNaN(value)
 * @requires forall(0, x.length, (i) => forall(i, x.length, (j) => x[i] <= x[j]))
 * @ensures below: implies(x.every((v) => v > value), result === 0)
 * @ensures above: implies(x.every((v) => v < value), result === 1)
 * @example
 * quantileRankSorted([1, 2, 3, 4], 3); // => 0.75
 * quantileRankSorted([1, 2, 3, 3, 4], 3); // => 0.7
 * quantileRankSorted([1, 2, 3, 4], 6); // => 1
 * quantileRankSorted([1, 2, 3, 3, 5], 4); // => 0.8
 */
function quantileRankSorted(x, value) {
    if (x.length === 0) {
        throw new Error("quantileRankSorted requires at least one data point");
    }

    // Value is lesser than any value in the array
    if (value < x[0]) {
        return 0;
    }

    // Value is greater than any value in the array
    if (value > x[x.length - 1]) {
        return 1;
    }

    let l = lowerBound(x, value);

    // Value is not in the array
    if (x[l] !== value) {
        return l / x.length;
    }

    l++;

    const u = upperBound(x, value);

    // The value exists only once in the array
    if (u === l) {
        return l / x.length;
    }

    // Here, we are basically computing the mean of the range of indices
    // containing our searched value. But, instead, of initializing an
    // array and looping over it, there is a dedicated math formula that
    // we apply below to get the result.
    const r = u - l + 1;
    const sum = (r * (u + l)) / 2;
    const mean = sum / r;

    return mean / x.length;
}

/**
 * @param {readonly number[]} x
 * @param {number} value
 * @returns {int}
 * @requires x.length <= 1000000 && !Number.isNaN(value)
 * @requires forall(0, x.length, (i) => forall(i, x.length, (j) => x[i] <= x[j]))
 * @ensures range: 0 <= result && result <= x.length
 * @ensures before: forall(0, result, (i) => x[i] < value)
 * @ensures after: forall(result, x.length, (i) => value <= x[i])
 */
function lowerBound(x, value) {
    let mid = 0;
    let lo = 0;
    let hi = x.length;

    /**
     * @invariant 0 <= lo && lo <= hi && hi <= x.length
     * @invariant forall(0, lo, (i) => x[i] < value)
     * @invariant forall(hi, x.length, (i) => value <= x[i])
     * @decreases hi - lo
     */
    while (lo < hi) {
        mid = (lo + hi) >>> 1;

        /** @assert lo <= mid && mid < hi */
        if (value <= x[mid]) {
            hi = mid;
        } else {
            lo = mid + 1;
        }
    }

    return lo;
}

/**
 * @param {readonly number[]} x
 * @param {number} value
 * @returns {int}
 * @requires x.length <= 1000000 && !Number.isNaN(value)
 * @requires forall(0, x.length, (i) => forall(i, x.length, (j) => x[i] <= x[j]))
 * @ensures range: 0 <= result && result <= x.length
 * @ensures before: forall(0, result, (i) => x[i] <= value)
 * @ensures after: forall(result, x.length, (i) => value < x[i])
 */
function upperBound(x, value) {
    let mid = 0;
    let lo = 0;
    let hi = x.length;

    /**
     * @invariant 0 <= lo && lo <= hi && hi <= x.length
     * @invariant forall(0, lo, (i) => x[i] <= value)
     * @invariant forall(hi, x.length, (i) => value < x[i])
     * @decreases hi - lo
     */
    while (lo < hi) {
        mid = (lo + hi) >>> 1;

        /** @assert lo <= mid && mid < hi */
        if (value >= x[mid]) {
            lo = mid + 1;
        } else {
            hi = mid;
        }
    }

    return lo;
}

export default quantileRankSorted;
