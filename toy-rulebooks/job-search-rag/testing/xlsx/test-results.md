# Test Results: xlsx

## Summary

| Metric | Value |
|--------|-------|
| Total Fields Tested | 18 |
| Passed | 14 |
| Failed | 4 |
| Score | 77.8% |
| Duration | 2s |

## Score by Field Class

| Class | Passed | Tested | Score |
|-------|--------|--------|-------|
| Scalar (calculated) | — | 0 | n/a |
| Lookup (INDEX/MATCH) | 12 | 12 | 100.0% |
| Aggregation (COUNTIFS/SUMIFS) | 2 | 6 | 33.3% |

## Results by Entity

### job_boards

- Fields: 2/4 (50.0%)
- Computed columns: job_listings

| PK | Field | Expected | Actual |
|-----|-------|----------|--------|
| weworkremotely | job_listings | 1 | 0 |
| ziprecruiter | job_listings | 5 | 0 |

### search_urls

- Fields: 8/8 (100.0%)
- Computed columns: job_board_name

### resumes

- Fields: 0/2 (0.0%)
- Computed columns: resume_sections, search_runs

| PK | Field | Expected | Actual |
|-----|-------|----------|--------|
| resume-platform-2026q1 | resume_sections | 8 | 4 |
| resume-platform-2026q1 | search_runs | 1 | 0 |

### resume_sections

- Fields: 4/4 (100.0%)
- Computed columns: resume_name
