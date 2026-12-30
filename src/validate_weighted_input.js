/**
 * Validate values and weights for weighted statistics and return the total
 * weight.
 *
 * @param {readonly number[]} x input values
 * @param {readonly number[]} weights weights for each input value
 * @param {string} name function name for error messages
 * @returns {number} total weight
 * @private
 * @ensures shape: x.length === weights.length && x.length > 0
 * @ensures valid: weights.every((w) => !(w < 0))
 * @ensures total: !(result <= 0)
 * @ensures single: implies(weights.length === 1, result === weights[0] || Number.isNaN(weights[0]))
 */
function validateWeightedInput(x, weights, name) {
    if (x.length === 0) {
        throw new Error(`${name} requires at least one data point`);
    }

    if (x.length !== weights.length) {
        throw new Error(
            `${name} requires values and weights to be the same length`
        );
    }

    let totalWeight = 0;

    /**
     * @invariant 0 <= i && i <= weights.length
     * @invariant forall(0, i, (j) => !(weights[j] < 0))
     * @invariant !(totalWeight < 0)
     * @invariant implies(i === 0, totalWeight === 0)
     * @invariant implies(i === 1, totalWeight === weights[0] || Number.isNaN(weights[0]))
     * @decreases weights.length - i
     */
    for (let i = 0; i < weights.length; i++) {
        if (weights[i] < 0) {
            throw new Error(`${name} requires weights to be non-negative`);
        }

        totalWeight += weights[i];
    }

    if (totalWeight === 0) {
        throw new Error(`${name} requires at least one positive weight`);
    }

    return totalWeight;
}

export default validateWeightedInput;
