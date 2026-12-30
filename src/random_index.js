/**
 * Turn a random number into an index of an array.
 *
 * @private
 * @param {number} random number from 0 inclusive to 1 exclusive
 * @param {int} length number of items to choose from
 * @returns {int} index of an item
 * @requires 0 <= random && random < 1 && length >= 1
 * @ensures valid: 0 <= result && result < length
 * @ensures first: implies(random === 0, result === 0)
 */
function randomIndex(random, length) {
    return Math.floor(random * length);
}

export default randomIndex;
