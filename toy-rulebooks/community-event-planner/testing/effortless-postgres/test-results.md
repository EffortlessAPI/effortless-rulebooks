# Test Results: effortless-postgres

## Summary

| Metric | Value |
|--------|-------|
| Total Fields Tested | 182 |
| Passed | 182 |
| Failed | 0 |
| Score | 100.0% |
| Duration | 5s |

## Score by Field Class

| Class | Passed | Tested | Score |
|-------|--------|--------|-------|
| Scalar (calculated) | 93 | 93 | 100.0% |
| Lookup (INDEX/MATCH) | 72 | 72 | 100.0% |
| Aggregation (COUNTIFS/SUMIFS) | 17 | 17 | 100.0% |

## Results by Entity

### venues

- Fields: 3/3 (100.0%)
- Computed columns: name

### speakers

- Fields: 15/15 (100.0%)
- Computed columns: name, assignment_count, is_overbooked

### events

- Fields: 68/68 (100.0%)
- Computed columns: name, venue_name, venue_capacity, event_end, total_speakers_assigned, has_speakers, booked_capacity, available_capacity, at_capacity, venue_conflict_count, has_venue_conflict, event_status, registration_deadline, is_registration_open, capacity_headroom, has_headroom_for_overbooking, recommended_overbooking_factor

### assignments

- Fields: 70/70 (100.0%)
- Computed columns: name, event_name, speaker_name, event_date, speaker_avail_start, speaker_avail_end, is_available

### attendees

- Fields: 5/5 (100.0%)
- Computed columns: name

### rsv_ps

- Fields: 21/21 (100.0%)
- Computed columns: name, event_name, attendee_name
