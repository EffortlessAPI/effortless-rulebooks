# Test Results: effortless-postgres

## Summary

| Metric | Value |
|--------|-------|
| Total Fields Tested | 81 |
| Passed | 72 |
| Failed | 9 |
| Score | 88.9% |
| Duration | 5s |

## Score by Field Class

| Class | Passed | Tested | Score |
|-------|--------|--------|-------|
| Scalar (calculated) | 33 | 33 | 100.0% |
| Lookup (INDEX/MATCH) | 27 | 36 | 75.0% |
| Aggregation (COUNTIFS/SUMIFS) | 12 | 12 | 100.0% |

## Results by Entity

### 形状

- Fields: 18/27 (66.7%)
- Computed columns: 边的类型, 边标签, 边长, 边的数量, 边角, 角度总和, 最大边长, 非斜边角度总和, 勾股定理成立

| PK | Field | Expected | Actual |
|-----|-------|----------|--------|
| 1 | 边标签 | 阿, 比, 西 | None |
| 1 | 边长 | 3, 4, 5 | None |
| 1 | 边角 | 37, 53, 90 | None |
| 2 | 边标签 | 阿, 比, 西, 迪 | None |
| 2 | 边长 | 5, 5, 5, 5 | None |
| 2 | 边角 | 90, 90, 90, 90 | None |
| 3 | 边标签 | 阿, 比 | None |
| 3 | 边长 | 14, 14 | None |
| 3 | 边角 | 180, 180 | None |

### 边

- Fields: 54/54 (100.0%)
- Computed columns: 名称, 形状的最大边长, 边的数量, 是否为斜边, 形状类型, 长度平方
