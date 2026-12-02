# Test Results: effortless-postgres

## Summary

| Metric | Value |
|--------|-------|
| Total Fields Tested | 2084 |
| Passed | 1308 |
| Failed | 776 |
| Score | 62.8% |
| Duration | 11s |

## Score by Field Class

| Class | Passed | Tested | Score |
|-------|--------|--------|-------|
| Scalar (calculated) | 865 | 1228 | 70.4% |
| Lookup (INDEX/MATCH) | 358 | 764 | 46.9% |
| Aggregation (COUNTIFS/SUMIFS) | 85 | 92 | 92.4% |

## Results by Entity

### systems

- Fields: 15/56 (26.8%)
- Computed columns: empirical_fit_quality, empirical_slope_deviation, measurement_noise_level, data_quality_score, relative_slope_error, is_high_quality_fit, scale_range_span, measure_range_span

| PK | Field | Expected | Actual |
|-----|-------|----------|--------|
| Earthquakes | empirical_fit_quality | None | 0.988159 |
| Earthquakes | measurement_noise_level | None | 0.18 |
| Earthquakes | data_quality_score | 0.0 | 0.976256624845 |
| Earthquakes | scale_range_span | 0 | 2.1072099696478684 |
| Earthquakes | measure_range_span | 0 | -2.1180450286603995 |
| ForestFires | empirical_fit_quality | None | 0.994038 |
| ForestFires | measurement_noise_level | None | 0.18 |
| ForestFires | data_quality_score | 0.0 | 0.989697036054 |
| ForestFires | is_high_quality_fit | False | True |
| ForestFires | scale_range_span | 0 | 2.1072099696478684 |
| ForestFires | measure_range_span | 0 | -2.7520267336381934 |
| Koch | empirical_fit_quality | None | 0.991272 |
| Koch | measurement_noise_level | None | 0.12 |
| Koch | data_quality_score | 0.0 | 0.983256574608 |
| Koch | is_high_quality_fit | False | True |
| Koch | scale_range_span | 0 | 3.3398487833416431810 |
| Koch | measure_range_span | 0 | -0.8680563618230416 |
| Sandpile | empirical_fit_quality | None | 0.992746 |
| Sandpile | measurement_noise_level | None | 0.18 |
| Sandpile | data_quality_score | 0.0 | 0.969293368496 |
| ... | ... | (21 more) | ... |

### scales

- Fields: 511/728 (70.2%)
- Computed columns: base_scale, scale_factor, scale_factor_power, scale, log_scale, log_measure, theoretical_log_log_slope, empirical_log_log_slope, system_min_log_scale, system_max_log_scale, system_delta_log_scale, scale_ratio, log_scale_normalized

| PK | Field | Expected | Actual |
|-----|-------|----------|--------|
| Earthquakes_0 | empirical_log_log_slope | 0 | -1.00514189813478422600 |
| Earthquakes_0 | system_max_log_scale | 0 | 2.1072099696478684 |
| Earthquakes_0 | system_delta_log_scale | 0 | 2.1072099696478684 |
| Earthquakes_1 | empirical_log_log_slope | 0 | -1.00514189813478422600 |
| Earthquakes_1 | system_max_log_scale | 0 | 2.1072099696478684 |
| Earthquakes_1 | system_delta_log_scale | 0 | 2.1072099696478684 |
| Earthquakes_1 | log_scale_normalized | 0 | 0.14285714285714285714 |
| Earthquakes_2 | empirical_log_log_slope | 0 | -1.00514189813478422600 |
| Earthquakes_2 | system_max_log_scale | 0 | 2.1072099696478684 |
| Earthquakes_2 | system_delta_log_scale | 0 | 2.1072099696478684 |
| Earthquakes_2 | log_scale_normalized | 0 | 0.28571428571428571429 |
| Earthquakes_3 | empirical_log_log_slope | 0 | -1.00514189813478422600 |
| Earthquakes_3 | system_max_log_scale | 0 | 2.1072099696478684 |
| Earthquakes_3 | system_delta_log_scale | 0 | 2.1072099696478684 |
| Earthquakes_3 | log_scale_normalized | 0 | 0.42857142857142857143 |
| Earthquakes_4 | empirical_log_log_slope | 0 | -1.00514189813478422600 |
| Earthquakes_4 | system_max_log_scale | 0 | 2.1072099696478684 |
| Earthquakes_4 | system_delta_log_scale | 0 | 2.1072099696478684 |
| Earthquakes_4 | log_scale_normalized | 0 | 0.57142857142857142857 |
| Earthquakes_5 | empirical_log_log_slope | 0 | -1.00514189813478422600 |
| ... | ... | (197 more) | ... |

### system_stats

- Fields: 105/161 (65.2%)
- Computed columns: system_display_name, theoretical_log_log_slope, point_count, min_log_scale, max_log_scale, min_log_measure, max_log_measure, delta_log_measure, delta_log_scale, empirical_log_log_slope, slope_error, fitted_slope, fitted_vs_empirical_delta, r2, quality_weighted_slope, residual_rms, noise_sigma, slope_to_noise_ratio, deviation_score, abs_delta_log_measure, log_log_area, data_density, relative_slope_error

| PK | Field | Expected | Actual |
|-----|-------|----------|--------|
| Earthquakes_Stats | fitted_slope | None | -0.987955 |
| Earthquakes_Stats | fitted_vs_empirical_delta | 1.0051418981347842 | 0.01718689813478422600 |
| Earthquakes_Stats | r2 | None | 0.988159 |
| Earthquakes_Stats | quality_weighted_slope | 0 | -0.976256624845 |
| Earthquakes_Stats | residual_rms | None | 0.074595 |
| Earthquakes_Stats | noise_sigma | None | 0.18 |
| Earthquakes_Stats | slope_to_noise_ratio | 0 | 5.58412165630435681111 |
| Earthquakes_Stats | deviation_score | None | 0.075561 |
| ForestFires_Stats | fitted_slope | None | -1.304367 |
| ForestFires_Stats | fitted_vs_empirical_delta | 1.306004989193402 | 0.00163798919340203504 |
| ForestFires_Stats | r2 | None | 0.994038 |
| ForestFires_Stats | quality_weighted_slope | 0 | -1.296590363946 |
| ForestFires_Stats | residual_rms | None | 0.069674 |
| ForestFires_Stats | noise_sigma | None | 0.18 |
| ForestFires_Stats | slope_to_noise_ratio | 0 | 7.25558327329667797244 |
| ForestFires_Stats | deviation_score | None | 0.069811 |
| Koch_Stats | fitted_slope | None | -0.270086 |
| Koch_Stats | fitted_vs_empirical_delta | 0.25990888154957686 | -0.01017711845042311817 |
| Koch_Stats | r2 | None | 0.991272 |
| Koch_Stats | quality_weighted_slope | 0 | -0.267728689392 |
| ... | ... | (36 more) | ... |

### measurement_models

- Fields: 49/63 (77.8%)
- Computed columns: mean_absolute_residual, outlier_count, total_point_count, outlier_rate, effective_point_count, residual_rms_from_inference, cutoff_log_min_scale, cutoff_log_max_scale, cutoff_range_span

| PK | Field | Expected | Actual |
|-----|-------|----------|--------|
| Earthquakes_MM1 | mean_absolute_residual | 1.0571906951278027 | 0.0581080165953433436250 |
| Earthquakes_MM1 | residual_rms_from_inference | None | 0.074595 |
| ForestFires_MM1 | mean_absolute_residual | 1.348887609016403 | 0.0517086370176003573755 |
| ForestFires_MM1 | residual_rms_from_inference | None | 0.069674 |
| Koch_MM1 | mean_absolute_residual | 0.4411783029868512 | 0.0224242115330215680395548 |
| Koch_MM1 | residual_rms_from_inference | None | 0.027705 |
| Sandpile_MM1 | mean_absolute_residual | 1.0675533410704579 | 0.0472116622111431482704 |
| Sandpile_MM1 | residual_rms_from_inference | None | 0.057567 |
| ScaleFreeNet_MM1 | mean_absolute_residual | 2.677293657644161 | 0.0575057387198356035466 |
| ScaleFreeNet_MM1 | residual_rms_from_inference | None | 0.074995 |
| Sierpinski_MM1 | mean_absolute_residual | 1.6652729887135704 | 0.029402967353358433927578 |
| Sierpinski_MM1 | residual_rms_from_inference | None | 0.035459 |
| ZipfWords_MM1 | mean_absolute_residual | 1.1325031362673876 | 0.0415125052544912329993 |
| ZipfWords_MM1 | residual_rms_from_inference | None | 0.046013 |

### observed_scales

- Fields: 448/896 (50.0%)
- Computed columns: base_scale, scale_factor, scale_factor_power, scale, log_scale, log_measure, fitted_slope, fitted_intercept, residual_rms, predicted_log_measure, residual, residual_squared, standardized_residual, is_outlier, scale_ratio, abs_residual

| PK | Field | Expected | Actual |
|-----|-------|----------|--------|
| Earthquakes_OBS_0 | fitted_slope | None | -0.987955 |
| Earthquakes_OBS_0 | fitted_intercept | None | -0.014117 |
| Earthquakes_OBS_0 | residual_rms | None | 0.074595 |
| Earthquakes_OBS_0 | predicted_log_measure | 0.0 | -0.0141170000000000000000 |
| Earthquakes_OBS_0 | residual | 0.00864274756528515 | 0.0227597475652851490000 |
| Earthquakes_OBS_0 | residual_squared | 7.469708547724237e-05 | 0.0005180061092355032677419056 |
| Earthquakes_OBS_0 | standardized_residual | 0 | 0.3051108997290052818554 |
| Earthquakes_OBS_0 | abs_residual | 0.00864274756528515 | 0.0227597475652851490000 |
| Earthquakes_OBS_1 | fitted_slope | None | -0.987955 |
| Earthquakes_OBS_1 | fitted_intercept | None | -0.014117 |
| Earthquakes_OBS_1 | residual_rms | None | 0.074595 |
| Earthquakes_OBS_1 | predicted_log_measure | 0.0 | -0.3115210893662085464460 |
| Earthquakes_OBS_1 | residual | -0.296021174991614 | 0.0154999143745945464460 |
| Earthquakes_OBS_1 | residual_squared | 0.08762853604341576 | 0.0002402473456197626498850855 |
| Earthquakes_OBS_1 | standardized_residual | 0 | 0.2077875779153367711777 |
| Earthquakes_OBS_1 | abs_residual | 0.296021174991614 | 0.0154999143745945464460 |
| Earthquakes_OBS_2 | fitted_slope | None | -0.987955 |
| Earthquakes_OBS_2 | fitted_intercept | None | -0.014117 |
| Earthquakes_OBS_2 | residual_rms | None | 0.074595 |
| Earthquakes_OBS_2 | predicted_log_measure | 0.0 | -0.6089251787324170928920 |
| ... | ... | (428 more) | ... |

### inference_runs

- Fields: 140/140 (100.0%)
- Computed columns: slope_confidence_interval, min_log_scale, max_log_scale, min_log_measure, max_log_measure, log_measure_range, abs_slope_delta, slope_is_significant, one_plus_residual_rms, fit_efficiency, normalized_rmse, slope_to_theoretical_ratio, one_minus_r2, point_count_minus_one, point_count_minus_two, adjusted_r2, residual_rms_squared, log_residual_rms_squared, log_point_count, bic

### scale_regimes

- Fields: 40/40 (100.0%)
- Computed columns: regime_span, regime_center, theoretical_log_log_slope, slope_deviation_from_global, points_in_regime
