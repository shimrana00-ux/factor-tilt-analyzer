# Factor Tilt Analyzer

**Calculate a transparent weighted composite from standardized value, quality, momentum, and size factor z-scores.**

[![Live Demo](https://img.shields.io/badge/Live-Demo-16a34a?style=for-the-badge)](https://shimrana00-ux.github.io/factor-tilt-analyzer/)
[![Free](https://img.shields.io/badge/Free-Open%20Access-0b3d2e?style=for-the-badge)](https://shimrana00-ux.github.io/factor-tilt-analyzer/)
[![MIT](https://img.shields.io/badge/License-MIT-111827?style=for-the-badge)](LICENSE)

**[▶ Open the calculator](https://shimrana00-ux.github.io/factor-tilt-analyzer/)**

## Inputs

Enter four comparable standardized factor scores (z-scores):
- Value: 30% weight
- Quality: 35% weight
- Momentum: 25% weight
- Size: 10% weight

## Formula

`Composite = 0.30 × Value + 0.35 × Quality + 0.25 × Momentum + 0.10 × Size`

The tool displays the weighted composite and each factor's contribution.

## Important limitations

The weights are fixed illustrative assumptions, not statistically estimated optimal weights. Inputs should be measured consistently and standardized against a clearly defined universe and period. The tool does not source factor data, estimate exposures, account for correlations, rebalance portfolios, or forecast returns. A high composite is not evidence of future outperformance and is not an investment recommendation.

## Run locally

Open `index.html` in a modern browser. No account or API key is required.

## Part of Eleanor Ridge

Browse the [Eleanor Ridge portfolio](https://shimrana00-ux.github.io/apex-stack/portfolio/).

## License

MIT — see [LICENSE](LICENSE).
