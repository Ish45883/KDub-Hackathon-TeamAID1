# Data dictionary

README section 6 was not present in the supplied repository. The entries below only describe fields explicitly required in the project request; confirm or complete them against the source section.

| field | type | unit | required | allowed values | when missing | source |
|---|---|---|---|---|---|---|
| `id` | text | N/A | TODO | TODO | TODO | TODO: README section 6 |
| `household_id` | text | N/A | TODO | TODO | TODO | TODO: README section 6 |
| `test_type` | text | N/A | TODO | `bacteria`, `nitrate`, `fluoride` | TODO | Project requirements; confirm against README section 6 |
| `status` | text | N/A | TODO | `recorded`, `no_result_recorded` | TODO | Project requirements; confirm against README section 6 |
| `sample_date` | ISO date or null | N/A | TODO | ISO date or `null` | Keep `null` when unknown | Project requirements; confirm against README section 6 |
| `result_text` | text or null | Lab's original wording | TODO | Original wording or `null` | Keep `null` when no result is recorded | Project requirements; confirm against README section 6 |
| `source` | text or null | N/A | TODO | Source text or `null` | Keep `null` when no source is recorded | Project requirements; confirm against README section 6 |
| `is_sample` | boolean | N/A | TODO | `true` for fictional sample data | TODO | Project requirements; confirm against README section 6 |
