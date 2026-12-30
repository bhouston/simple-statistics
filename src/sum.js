/**
 * Our default sum is the [Kahan-Babuska algorithm](https://pdfs.semanticscholar.org/1760/7d467cda1d0277ad272deb2113533131dc09.pdf).
 * This method is an improvement over the classical
 * [Kahan summation algorithm](https://en.wikipedia.org/wiki/Kahan_summation_algorithm).
 * It aims at computing the sum of a list of numbers while correcting for
 * floating-point errors. Traditionally, sums are calculated as many
 * successive additions, each one with its own floating-point roundoff. These
 * losses in precision add up as the number of numbers increases. This alternative
 * algorithm is more accurate than the simple way of calculating sums by simple
 * addition.
 *
 * This runs in `O(n)`, linear time, with respect to the length of the array.
 *
 * @param {readonly number[]} x input
 * @return {number} sum of all input numbers
 * @ensures empty: implies(x.length === 0, result === 0)
 * @ensures single: implies(x.length === 1, result === x[0] || Number.isNaN(x[0]))
 * @ensures nan: implies(x.some((v) => Number.isNaN(v)), Number.isNaN(result))
 * @example
 * sum([1, 2, 3]); // => 6
 */
function sum(x) {
    // If the array is empty, we needn't bother computing its sum
    if (x.length === 0) {
        return 0;
    }

    // Initializing the sum as the first number in the array
    let total = x[0];

    // Keeping track of the floating-point error correction
    let correction = 0;

    let transition;

    if (typeof total !== "number") {
        return Number.NaN;
    }

    /**
     * @invariant 1 <= i && i <= x.length
     * @invariant implies(i === 1, Object.is(total, x[0]) && correction === 0)
     * @invariant implies(exists(0, i, (j) => Number.isNaN(x[j])), Number.isNaN(total))
     * @decreases x.length - i
     */
    for (let i = 1; i < x.length; i++) {
        if (typeof x[i] !== "number") {
            return Number.NaN;
        }
        transition = total + x[i];

        // Here we need to update the correction in a different fashion
        // if the new absolute value is greater than the absolute sum
        if (Math.abs(total) >= Math.abs(x[i])) {
            correction += total - transition + x[i];
        } else {
            correction += x[i] - transition + total;
        }

        total = transition;
    }

    // Returning the corrected sum
    return total + correction;
}

export default sum;
