# VerifyScript study

This branch adds [VerifyScript](https://verifyscript.org) contracts to Simple Statistics. Run them from the repository root:

```sh
npx verifyscript@0.0.22 check --isolated src/add_to_mean.js src/bernoulli_distribution.js src/bisect.js src/chunk.js src/ckmeans.js src/combine_means.js src/cumulative_std_logistic_probability.js src/equal_interval_breaks.js src/euclidean_distance.js src/extent.js src/extent_sorted.js src/factorial.js src/geometric_mean.js src/harmonic_mean.js src/jenks.js src/kernel_density_estimation.js src/log_average.js src/logit.js src/max.js src/max_sorted.js src/median_absolute_deviation.js src/min.js src/min_sorted.js src/mode_fast.js src/mode_sorted.js src/normal_distribution.js src/numeric_sort.js src/perceptron.js src/permutation_test.js src/probit.js src/product.js src/quantile.js src/quantile_rank_sorted.js src/quantile_sorted.js src/random_index.js src/relative_error.js src/root_mean_square.js src/sample_covariance.js src/scaled_root_mean_square.js src/sign.js src/silhouette.js src/subtract_from_mean.js src/sum.js src/sum_nth_power_deviations.js src/sum_simple.js src/t_test.js src/unique_count_sorted.js src/validate_weighted_input.js src/weighted_mean.js src/weighted_variance.js src/wilcoxon_rank_sum.js src/z_score.js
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
