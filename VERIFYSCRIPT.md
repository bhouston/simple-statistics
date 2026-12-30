# VerifyScript study

This branch adds [VerifyScript](https://verifyscript.org) contracts to Simple Statistics. Run them with the `vsc` command:

```sh
vsc check --isolated src/add_to_mean.js src/bernoulli_distribution.js src/ckmeans.js src/combine_means.js src/cumulative_std_logistic_probability.js src/extent.js src/extent_sorted.js src/factorial.js src/kernel_density_estimation.js src/max.js src/max_sorted.js src/min.js src/min_sorted.js src/mode_sorted.js src/numeric_sort.js src/product.js src/quantile.js src/quantile_rank_sorted.js src/relative_error.js src/sign.js src/subtract_from_mean.js src/sum.js src/sum_simple.js src/unique_count_sorted.js src/validate_weighted_input.js src/z_score.js
```

The check verifies 29 functions without a diagnostic. The contracts cover

- the smallest and largest value of a sample, including `NaN`,
- both binary searches behind the quantile rank, and the rank at the two ends,
- the validation of weights,
- the mode and the number of distinct values,
- sums and products of empty and single samples and of samples with `NaN`,
- ranges, signs and fixed points of scalar formulas,
- the comparators for sorting.

The contracts describe the current behavior where a bug limits it. `node verifyscript-repro.mjs` runs each reported bug and passes while the bugs exist.
