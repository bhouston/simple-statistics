import interquartileRange from "./interquartile_range.js";
import stddev from "./sample_standard_deviation.js";

const SQRT_2PI = Math.sqrt(2 * Math.PI);

/**
 * [Well-known kernels](https://en.wikipedia.org/wiki/Kernel_(statistics)#Kernel_functions_in_common_use)
 * @private
 */
const kernels = {
    /**
     * The gaussian kernel.
     * @private
     */
    gaussian: function (u) {
        return bell(u) / SQRT_2PI;
    }
};

/**
 * The smaller of the standard deviation and the scaled interquartile range,
 * which the bandwidth is proportional to.
 *
 * @private
 * @param {number} s sample standard deviation
 * @param {number} iqr interquartile range
 * @returns {number} spread
 * @requires s > 0 && iqr > 1e-300
 * @ensures positive: result > 0
 * @ensures capped: result <= s && result <= iqr
 */
function nrdSpread(s, iqr) {
    return Math.min(s, iqr / 1.34);
}

/**
 * Well known bandwidth selection methods
 * @private
 */
const bandwidthMethods = {
    /**
     * The ["normal reference distribution"
     * rule-of-thumb](https://stat.ethz.ch/R-manual/R-devel/library/MASS/html/bandwidth.nrd.html),
     * a commonly used version of [Silverman's
     * rule-of-thumb](https://en.wikipedia.org/wiki/Kernel_density_estimation#A_rule-of-thumb_bandwidth_estimator).
     * @private
     */
    nrd: function (x) {
        let s = stddev(x);
        const iqr = interquartileRange(x);
        if (typeof iqr === "number") {
            s = nrdSpread(s, iqr);
        }
        return 1.06 * s * Math.pow(x.length, -0.2);
    }
};

/**
 * [Kernel density estimation](https://en.wikipedia.org/wiki/Kernel_density_estimation)
 * is a useful tool for, among other things, estimating the shape of the
 * underlying probability distribution from a sample.
 *
 * @param X sample values
 * @param kernel The kernel function to use. If a function is provided, it should return non-negative values and integrate to 1. Defaults to 'gaussian'.
 * @param bandwidthMethod The "bandwidth selection" method to use, or a fixed bandwidth value. Defaults to "nrd", the commonly-used ["normal reference distribution" rule-of-thumb](https://stat.ethz.ch/R-manual/R-devel/library/MASS/html/bandwidth.nrd.html).
 * @returns {Function} An estimated [probability density function](https://en.wikipedia.org/wiki/Probability_density_function) for the given sample. The returned function runs in `O(X.length)`.
 */
function kernelDensityEstimation(X, kernel, bandwidthMethod) {
    let kernelFn;
    if (kernel === undefined) {
        kernelFn = kernels.gaussian;
    } else if (typeof kernel === "string") {
        if (!kernels[kernel]) {
            throw new Error('Unknown kernel "' + kernel + '"');
        }
        kernelFn = kernels[kernel];
    } else {
        kernelFn = kernel;
    }

    let bandwidth;
    if (typeof bandwidthMethod === "undefined") {
        bandwidth = bandwidthMethods.nrd(X);
    } else if (typeof bandwidthMethod === "string") {
        if (!bandwidthMethods[bandwidthMethod]) {
            throw new Error(
                'Unknown bandwidth method "' + bandwidthMethod + '"'
            );
        }
        bandwidth = bandwidthMethods[bandwidthMethod](X);
    } else {
        bandwidth = bandwidthMethod;
    }

    return function (x) {
        return kernelSum(X, x, kernelFn, bandwidth) / bandwidth / X.length;
    };
}

/**
 * Add up the kernel around every sample value at a position.
 *
 * @private
 * @param {readonly number[]} X sample values
 * @param {number} x position
 * @param {(u: number) => number} kernelFn
 * @param {number} bandwidth
 * @returns {number}
 * @pure kernelFn
 * @requires forall(0, X.length, (j) => kernelFn((x - X[j]) / bandwidth) >= 0)
 * @ensures nonnegative: result >= 0
 * @ensures empty: implies(X.length === 0, result === 0)
 */
function kernelSum(X, x, kernelFn, bandwidth) {
    let sum = 0;
    /**
     * @invariant 0 <= i && i <= X.length && sum >= 0
     * @invariant implies(i === 0, sum === 0)
     * @decreases X.length - i
     */
    for (let i = 0; i < X.length; i++) {
        sum += kernelFn((x - X[i]) / bandwidth);
    }
    return sum;
}

/**
 * The bell curve before it is scaled to an area of one.
 *
 * @private
 * @param {number} u distance from the center in standard deviations
 * @returns {number} height, which is one at the center
 * @requires !Number.isNaN(u)
 * @ensures range: 0 <= result && result <= 1
 * @ensures peak: implies(u === 0, result === 1)
 */
function bell(u) {
    const exponent = -0.5 * u * u;
    /** @assert exponent <= 0 */
    return Math.exp(exponent);
}

export default kernelDensityEstimation;
