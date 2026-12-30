/**
 * For a sorted input, counting the number of unique values
 * is possible in constant time and constant memory. This is
 * a simple implementation of the algorithm.
 *
 * Values are compared with `===`, so objects and non-primitive objects
 * are not handled in any special way.
 *
 * @param {readonly number[]} x an array of any kind of value
 * @returns {int} count of unique values
 * @ensures range: 0 <= result && result <= x.length
 * @ensures empty: (result === 0) === (x.length === 0)
 * @ensures same: implies(x.length > 0 && x.every((v) => v === x[0]), result === 1)
 * @ensures differs: implies(result === 1, x.every((v) => v === x[0]) || Number.isNaN(x[0]))
 * @example
 * uniqueCountSorted([1, 2, 3]); // => 3
 * uniqueCountSorted([1, 1, 1]); // => 1
 */
function uniqueCountSorted(x) {
    let uniqueValueCount = 0;
    let lastSeenValue;
    /**
     * @invariant 0 <= i && i <= x.length
     * @invariant 0 <= uniqueValueCount && uniqueValueCount <= i
     * @invariant (uniqueValueCount === 0) === (i === 0)
     * @invariant implies(i > 0, Object.is(lastSeenValue, x[0]) || uniqueValueCount >= 2)
     * @invariant implies(i > 0 && forall(0, x.length, (j) => x[j] === x[0]), uniqueValueCount === 1)
     * @invariant implies(uniqueValueCount === 1, forall(0, i, (j) => x[j] === x[0]) || Number.isNaN(x[0]))
     * @decreases x.length - i
     */
    for (let i = 0; i < x.length; i++) {
        if (i === 0 || x[i] !== lastSeenValue) {
            lastSeenValue = x[i];
            uniqueValueCount++;
        }
    }
    return uniqueValueCount;
}

export default uniqueCountSorted;
