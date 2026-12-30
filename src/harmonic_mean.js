/**
 * The [Harmonic Mean](https://en.wikipedia.org/wiki/Harmonic_mean) is
 * a mean function typically used to find the average of rates.
 * This mean is calculated by taking the reciprocal of the arithmetic mean
 * of the reciprocals of the input numbers.
 *
 * This is a [measure of central tendency](https://en.wikipedia.org/wiki/Central_tendency):
 * a method of finding a typical or central value of a set of numbers.
 *
 * This runs in `O(n)`, linear time, with respect to the length of the array.
 *
 * @param {readonly number[]} x sample of one or more data points
 * @returns {number} harmonic mean
 * @throws {Error} if x is empty
 * @throws {Error} if x contains a negative number
 * @requires x.length <= 1000000
 * @requires x.every((v) => !Number.isNaN(v))
 * @ensures valid: x.length > 0 && x.every((v) => v > 0)
 * @ensures one: implies(x.length === 1 && x[0] === 1, result === 1)
 * @example
 * harmonicMean([2, 3]).toFixed(2) // => '2.40'
 */
function harmonicMean(x) {
    if (x.length === 0) {
        throw new Error("harmonicMean requires at least one data point");
    }

    let reciprocalSum = 0;

    /**
     * @invariant 0 <= i && i <= x.length
     * @invariant forall(0, i, (j) => x[j] > 0)
     * @invariant implies(i === 0, reciprocalSum === 0)
     * @invariant implies(i === 1 && x[0] === 1, reciprocalSum === 1)
     * @decreases x.length - i
     */
    for (let i = 0; i < x.length; i++) {
        // the harmonic mean is only valid for positive numbers
        if (x[i] <= 0) {
            throw new Error(
                "harmonicMean requires only positive numbers as input"
            );
        }

        reciprocalSum += 1 / x[i];
    }

    // divide n by the reciprocal sum
    return x.length / reciprocalSum;
}

export default harmonicMean;
