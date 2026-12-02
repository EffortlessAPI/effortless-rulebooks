# Test Results: effortless-postgres

## Summary

| Metric | Value |
|--------|-------|
| Total Fields Tested | 90 |
| Passed | 90 |
| Failed | 0 |
| Score | 100.0% |
| Duration | 5s |

## Score by Field Class

| Class | Passed | Tested | Score |
|-------|--------|--------|-------|
| Scalar (calculated) | 18 | 18 | 100.0% |
| Lookup (INDEX/MATCH) | 53 | 53 | 100.0% |
| Aggregation (COUNTIFS/SUMIFS) | 19 | 19 | 100.0% |

## Results by Entity

### job_boards

- Fields: 4/4 (100.0%)
- Computed columns: job_listings

### search_urls

- Fields: 11/11 (100.0%)
- Computed columns: job_board_name

### resumes

- Fields: 2/2 (100.0%)
- Computed columns: resume_sections, search_runs

### resume_sections

- Fields: 8/8 (100.0%)
- Computed columns: resume_name

### search_runs

- Fields: 2/2 (100.0%)
- Computed columns: resume_name, score_results

### job_listings

- Fields: 18/18 (100.0%)
- Computed columns: job_board_name, score_results, decisions

### score_results

- Fields: 30/30 (100.0%)
- Computed columns: name, final_score, job_listing_name, search_run_name, company

### decisions

- Fields: 15/15 (100.0%)
- Computed columns: name, is_scoring_signal, job_listing_name, company, board
