import mean from "./mean.js";

/**
 * [Sample covariance](https://en.wikipedia.org/wiki/Sample_mean_and_covariance) of two datasets:
 * how much do the two datasets move together?
 * x and y are two datasets, represented as arrays of numbers.
 *
 * @param {Array<number>} x a sample of two or more data points
 * @param {Array<number>} y a sample of two or more data points
 * @throws {Error} if x and y do not have equal lengths
 * @throws {Error} if x or y have length of one or less
 * @returns {number} sample covariance
 * @example
 * sampleCovariance([1, 2, 3, 4, 5, 6], [6, 5, 4, 3, 2, 1]); // => -3.5
 */
function sampleCovariance(x, y) {
    // The two datasets must have the same length which must be more than 1
    if (x.length !== y.length) {
        throw new Error("sampleCovariance requires samples with equal lengths");
    }

    if (x.length < 2) {
        throw new Error(
            "sampleCovariance requires at least two data points in each sample"
        );
    }

    // determine the mean of each dataset so that we can judge each
    // value of the dataset fairly as the difference from the mean. this
    // way, if one dataset is [1, 2, 3] and [2, 3, 4], their covariance
    // does not suffer because of the difference in absolute values
    const xmean = mean(x);
    const ymean = mean(y);

    // this is Bessels' Correction: an adjustment made to sample statistics
    // that allows for the reduced degree of freedom entailed in calculating
    // values from samples rather than complete populations.
    const besselsCorrection = x.length - 1;

    // the covariance is weighted by the length of the datasets.
    return sumOfProducts(x, xmean, y, ymean) / besselsCorrection;
}

/**
 * Sum the products of the deviations of two samples.
 *
 * @private
 * @param {readonly number[]} x
 * @param {number} xmean
 * @param {readonly number[]} y
 * @param {number} ymean
 * @returns {number}
 * @requires x.length === y.length
 * @requires Number.isFinite(xmean) && Math.abs(ymean) <= 1e300 && y.every((v) => Math.abs(v) <= 1e300)
 * @ensures constant: implies(x.every((v) => v === xmean), result === 0)
 * @ensures unit: implies(x.length === 1 && x[0] === 1 && xmean === 0 && y[0] === 1 && ymean === 0, result === 1)
 */
function sumOfProducts(x, xmean, y, ymean) {
    let sum = 0;

    // for each pair of values, the covariance increases when their
    // difference from the mean is associated - if both are well above
    // or if both are well below
    // the mean, the covariance increases significantly.
    /**
     * @invariant 0 <= i && i <= x.length
     * @invariant implies(i === 0, sum === 0)
     * @invariant implies(i === 1 && x[0] === 1 && xmean === 0 && y[0] === 1 && ymean === 0, sum === 1)
     * @invariant implies(x.every((v) => v === xmean), sum === 0)
     * @decreases x.length - i
     */
    for (let i = 0; i < x.length; i++) {
        sum += productOfDeviations(x[i], xmean, y[i], ymean);
    }
    return sum;
}

/**
 * Multiply the deviations of a pair of values from their means.
 *
 * @private
 * @param {number} x
 * @param {number} xmean
 * @param {number} y
 * @param {number} ymean
 * @returns {number}
 * @requires Math.abs(y) <= 1e300 && Math.abs(ymean) <= 1e300
 * @ensures constant: implies(x === xmean && Number.isFinite(x), result === 0)
 * @ensures unit: implies(x === 1 && xmean === 0 && y === 1 && ymean === 0, result === 1)
 */
function productOfDeviations(x, xmean, y, ymean) {
    const deviationX = x - xmean;
    const deviationY = y - ymean;
    /**
     * @assert Number.isFinite(deviationY)
     * @assert implies(x === xmean && Number.isFinite(x), deviationX === 0)
     */
    return deviationX * deviationY;
}

export default sampleCovariance;
