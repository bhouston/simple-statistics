# VerifyScript study

This branch adds [VerifyScript](https://verifyscript.org) contracts to Simple Statistics. Run them from the repository root:

```sh
pnpm verify
```

The check verifies 75 functions without a diagnostic. The contracts cover

- the smallest and largest value of a sample, including `NaN`,
- both binary searches behind the quantile rank, and the first, last and interpolated quantile,
- distances, root mean squares and other means, which stay nonnegative,
- squared deviations and products of deviations, which are zero for constant samples,
- the validation of weights,
- the mode and the number of distinct values,
- sums and products of empty and single samples and of samples with `NaN`,
- class breaks, chunks and random indexes,
- the count of extreme results in a permutation test,
- ranges, signs and fixed points of scalar formulas,
- the comparators for sorting.

The contracts describe the current behavior. Where a function has a bug, a `@requires` clause names the limit. Some bounds, such as at most 1,000,000 values, only keep the proofs small.
