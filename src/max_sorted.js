/**
 * The maximum is the highest number in the array. With a sorted array,
 * the last element in the array is always the largest, so this calculation
 * can be done in one step, or constant time.
 *
 * @param {readonly number[]} x input
 * @returns {number} maximum value
 * @throws {Error} if x is empty
 * @requires forall(0, x.length, (i) => forall(i, x.length, (j) => x[i] <= x[j]))
 * @ensures highest: x.every((v) => v <= result)
 * @ensures member: x.some((v) => v === result)
 * @example
 * maxSorted([-100, -10, 1, 2, 5]); // => 5
 */
function maxSorted(x) {
    if (x.length === 0) {
        throw new Error("max requires at least one data point");
    }

    return x[x.length - 1];
}

export default maxSorted;
