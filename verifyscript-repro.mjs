// Runs each bug that the VerifyScript study reports. It passes while the bugs exist.
// node verifyscript-repro.mjs [path of index.js to test]
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { pathToFileURL } from "node:url";

const url = pathToFileURL(process.argv[2] ?? "index.js").href;
const ss = await import(url);

const bugs = {
    "jenks returns undefined breaks or throws with repeated values"() {
        assert.deepEqual(ss.jenks([1, 2, 2], 3), [undefined, 1, 2, 2]);
        assert.deepEqual(ss.jenks([5, 5, 5], 3), [undefined, 5, 5, 5]);
        assert.throws(() => ss.jenks([1, 1, 1, 1], 4), TypeError);
    },
    "permutationTest misses ties between decimal values"() {
        // Four of the ten ways to split the values instead of seven
        const decimals = ss.permutationTest([0.9, 1.4, 2.9], [0.9, 0.9]);
        const tenTimes = ss.permutationTest([9, 14, 29], [9, 9]);
        assert.ok(Math.abs(decimals - 0.4) < 0.05);
        assert.ok(Math.abs(tenTimes - 0.7) < 0.05);
    },
    "tTest divides by the population standard deviation"() {
        // The mean is 2 and the standard error is sqrt(2) / sqrt(2) = 1
        assert.equal(ss.tTest([1, 3], 0), 2 * Math.SQRT2);
    },
    "kernelDensityEstimation returns NaN when the quartiles are equal"() {
        const density = ss.kernelDensityEstimation([1, 2, 2, 2, 2, 3]);
        for (const x of [0, 1, 2, 2.5]) assert.ok(Number.isNaN(density(x)));
    },
    "equal decimal values look like a varied sample"() {
        const same = [0.1, 0.1, 0.1];
        const points = same.map((x, i) => [x, 2 ** i]);
        assert.equal(ss.sampleSkewness(same), -2.4494897427831788);
        assert.ok(Number.isNaN(ss.sampleSkewness([0.3, 0.3, 0.3])));
        assert.ok(Math.abs(ss.sampleKurtosis([...same, ...same])) > 3);
        assert.ok(!Number.isNaN(ss.sampleCorrelation(same, [1, 2, 4])));
        assert.ok(ss.tTest(same, 0.1) > 1);
        assert.equal(ss.tTestTwoSample(same, same), 0);
        assert.ok(ss.linearRegression(points).m > 10);
        assert.ok(ss.weightedLinearRegression(points, [1, 1, 1]).m > 10);
    },
    "a correlation exceeds 1"() {
        assert.ok(ss.sampleCorrelation([1, 1, 2], [10, 10, 20]) > 1);
        assert.ok(ss.sampleRankCorrelation([1, 2, 3, 4], [1, 2, 3, 4]) > 1);
    },
    "weightedQuantile depends on the order of the pairs"() {
        const { weightedQuantile } = ss;
        assert.equal(weightedQuantile([10, 20, 30], [0.3, 0.2, 0.1], 0.5), 10);
        assert.equal(weightedQuantile([30, 20, 10], [0.1, 0.2, 0.3], 0.5), 20);
        // The weight of 8 is zero
        assert.equal(weightedQuantile([2, 4, -8, 8], [0.3, 0.1, 0.2, 0], 1), 8);
    },
    "weightedLinearRegression fails when one weight is positive"() {
        const points = [
            [1, 2],
            [3, 4]
        ];
        const { m, b } = ss.weightedLinearRegression(points, [1, 0]);
        assert.ok(Number.isNaN(m) && Number.isNaN(b));
    },
    "an infinite value turns a sum into NaN"() {
        assert.ok(Number.isNaN(ss.sum([Infinity, 0])));
        assert.ok(Number.isNaN(ss.mean([Infinity, 0])));
        assert.ok(Number.isNaN(ss.weightedMean([Infinity, 0], [1, 1])));
        assert.equal(ss.sumSimple([Infinity, 0]), Infinity);
    },
    "probit is not monotonic at 0 and 1"() {
        assert.ok(ss.probit(0) > ss.probit(0.00001));
        assert.ok(ss.probit(1) < ss.probit(0.99999));
    },
    "BayesianClassifier merges different properties"() {
        const score = (item) => {
            const model = new ss.BayesianClassifier();
            model.train(item, "category");
            return model.score(item).category;
        };
        assert.equal(score({ first: "last_x", first_last: "x" }), 1);
        assert.equal(score({ first: "last_x", second: "x" }), 2);
    },
    "factorial and gamma do not return for a large integer"() {
        for (const call of ["factorial(1e300)", "gamma(1e300)"]) {
            const code = `import(${JSON.stringify(url)}).then((ss) => ss.${call})`;
            const run = spawnSync(process.execPath, ["-e", code], {
                timeout: 3000
            });
            assert.equal(run.error?.code, "ETIMEDOUT");
        }
    },
    "gamma has the wrong sign just below zero"() {
        assert.ok(ss.gamma(-1e-17) > 0);
        assert.ok(ss.gamma(-1e-15) < 0);
    }
};

for (const [name, run] of Object.entries(bugs)) {
    run();
    console.log("reproduced:", name);
}
