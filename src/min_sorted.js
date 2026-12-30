/**
 * The minimum is the lowest number in the array. With a sorted array,
 * the first element in the array is always the smallest, so this calculation
 * can be done in one step, or constant time.
 *
 * @param {readonly number[]} x input
 * @returns {number} minimum value
 * @throws {Error} if x is empty
 * @requires forall(0, x.length, (i) => forall(i, x.length, (j) => x[i] <= x[j]))
 * @ensures lowest: x.every((v) => result <= v)
 * @ensures member: x.some((v) => v === result)
 * @example
 * minSorted([-100, -10, 1, 2, 5]); // => -100
 */
function minSorted(x) {
    if (x.length === 0) {
        throw new Error("min requires at least one data point");
    }

    return x[0];
}

export default minSorted;
