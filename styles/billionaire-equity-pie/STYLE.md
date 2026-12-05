# 68 · Cap-Table Dilution From Seed to IPO / 创业股权稀释与百亿敲钟

The wheel represents one hypothetical company's issued shares. Gold belongs to the founder. The other metal segments identify later shareholder cohorts. Thin rings inside the dial preserve the original ownership fractions after each financing.

| Seconds | Round | Company value | Founder share | Paper value |
| --- | --- | ---: | ---: | ---: |
| 0–4 | Seed | $200,000 | 100% | $200,000 |
| 4–8 | Series A | $8 million | 62.5% | $5 million |
| 8–12 | Series B | $120 million | 40% | $48 million |
| 12–16 | IPO | $12 billion | 16% | $1.92 billion |
| 16–20 | Bell close-up | $12 billion | 16% | 9,600× the seed stake |

## Construction

The wheel grows on a logarithmic radius scale so the seed certificate remains visible. Sector angle encodes ownership linearly. Each row of `ROUNDS` sums to one. The ledger multiplies share by the current valuation and compares the resulting holding with the seed stake. The model assumes a single share class and excludes taxes, fees, and sales by the founder.

A raked seed die tips toward the camera, later ownership cohorts enter clockwise, and the final gold wedge separates as the clapper swings. The ledger sits left of the wheel in landscape and below it in portrait. Keep the final comparison tied to the ledger's starting stake when adapting the round schedule. The soundtrack uses `editorial_pulse`, a low thud for the listing, and a chime for the bell.
