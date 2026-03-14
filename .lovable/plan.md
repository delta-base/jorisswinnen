

# Update Sales Data Points by 35%

## Overview

Update all numeric `actual` values in the SALES pillar (BDR Metrics, AE Metrics, CS Metrics, and Funnel Health sections) by 35% to reflect improved performance targets.

## Data Changes

### BDR Metrics (all actuals +35%)
| KPI | Old Actual | New Actual (×1.35) |
|-----|-----------|-------------------|
| Outbound sequences/week | 20 | 27 |
| Response rate | 5% | 6.8% |
| Meetings booked/week | 3 | 4 |
| Show rate | 55% | 74% |
| AE qualification rate | 20% | 27% |
| Pipeline contribution | 3x | 4x |

### AE Metrics (all actuals +35%)
| KPI | Old Actual | New Actual (×1.35) |
|-----|-----------|-------------------|
| Discovery → Demo | 40% | 54% |
| Demo → Trial | 25% | 34% |
| Trial → Close | 15% | 20% |
| Sales cycle (days) | 75d | 101d |
| Avg ACV | €10K | €13.5K |
| Win rate vs Snyk | 35% | 47% |
| Win rate vs Checkmarx | 45% | 61% |

### CS Metrics (all actuals +35%)
| KPI | Old Actual | New Actual (×1.35) |
|-----|-----------|-------------------|
| Time to first scan | 60min | 81min |
| Time to first finding | 18d | 24d |
| NRR | 80% | 108% |
| GRR | 70% | 95% |
| QBR completion rate | 60% | 81% |
| Champion login frequency | Monthly | Monthly (text unchanged) |
| CSAT / NPS | 15 | 20 |

### Funnel Health (all actuals +35%)
| KPI | Old Actual | New Actual (×1.35) |
|-----|-----------|-------------------|
| ICP fit % | 62% | 84% |
| Champion identified % | 45% | 61% |
| Expansion opportunity % | 18% | 24% |
| At-risk account % | 28% | 38% |

## Implementation Notes

- Numeric values are multiplied by 1.35 (35% increase)
- Percentage strings formatted with one decimal place where needed
- Monetary values formatted with K suffix
- Text values like "3x" and "Monthly" handled appropriately
- Status fields recalculated based on new actuals vs targets

## Files to Modify

| File | Action |
|------|--------|
| `src/data/dashboardData.ts` | Update all 24 Sales KPI actual values |

