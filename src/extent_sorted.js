/**
 * The extent is the lowest & highest number in the array. With a sorted array,
 * the first element in the array is always the lowest while the last element is always the largest, so this calculation
 * can be done in one step, or constant time.
 *
 * @param {readonly number[]} x input
 * @returns {readonly number[]} minimum & maximum value
 * @throws {Error} if x is empty
 * @requires forall(0, x.length, (i) => forall(i, x.length, (j) => x[i] <= x[j]))
 * @ensures pair: result.length === 2
 * @ensures bounds: x.every((v) => result[0] <= v && v <= result[1])
 * @ensures members: x.some((v) => v === result[0]) && x.some((v) => v === result[1])
 * @example
 * extentSorted([-100, -10, 1, 2, 5]); // => [-100, 5]
 */
function extentSorted(x) {
    if (x.length === 0) {
        throw new Error("extent requires at least one data point");
    }

    return [x[0], x[x.length - 1]];
}

export default extentSorted;
