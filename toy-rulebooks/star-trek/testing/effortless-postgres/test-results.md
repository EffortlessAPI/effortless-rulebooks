# Test Results: effortless-postgres

## Summary

| Metric | Value |
|--------|-------|
| Total Fields Tested | 3961 |
| Passed | 3948 |
| Failed | 13 |
| Score | 99.7% |
| Duration | 5s |

## Score by Field Class

| Class | Passed | Tested | Score |
|-------|--------|--------|-------|
| Scalar (calculated) | 1011 | 1011 | 100.0% |
| Lookup (INDEX/MATCH) | 2849 | 2862 | 99.5% |
| Aggregation (COUNTIFS/SUMIFS) | 88 | 88 | 100.0% |

## Results by Entity

### series

- Fields: 80/80 (100.0%)
- Computed columns: name, total_seasons, total_episodes, is_long_running, rating_count, rating_total, rating, is_good

### seasons

- Fields: 220/220 (100.0%)
- Computed columns: name, show_title, show_description, show_network, episode_count

### episodes

- Fields: 3572/3572 (100.0%)
- Computed columns: name, season_number, season_title, season_description

### movies

- Fields: 8/8 (100.0%)
- Computed columns: name, crew_count

### crew_assignments

- Fields: 16/16 (100.0%)
- Computed columns: name, person_name, movie_title, crew_type_name

### ratings

- Fields: 52/65 (80.0%)
- Computed columns: name, display_name, series_name, episode_name, episode_season_title

| PK | Field | Expected | Actual |
|-----|-------|----------|--------|
| episode-1-tos-season-1-episode-01-alexis-cruz | series_name | - | None |
| episode-1-tos-season-1-episode-02-morgan-lee | series_name | - | None |
| episode-1-tos-season-1-episode-03-jamie-fox | series_name | - | None |
| episode-1-tos-season-1-episode-07-taylor-brooks | series_name | - | None |
| episode-1-tos-season-1-episode-08-robin-singh | series_name | - | None |
| episode-1-tos-season-1-episode-09-jordan-kim | series_name | - | None |
| episode-1-tos-season-1-episode-10-dylan-reed | series_name | - | None |
| episode-1-tos-season-1-episode-11-casey-morgan | series_name | - | None |
| episode-1-tos-season-1-episode-12-sydney-park | series_name | - | None |
| series-1-tos-alex-mercer | episode_name | -Episode-0 | None |
| series-1-tos-drew-patel | episode_name | -Episode-0 | None |
| series-1-tos-riley-shaw | episode_name | -Episode-0 | None |
| series-2-tng-avery-chen | episode_name | -Episode-0 | None |
