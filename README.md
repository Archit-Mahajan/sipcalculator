# SIP & Lumpsum Calculator

A sophisticated, dark-themed React application for calculating mutual fund returns. Designed with a passbook/ledger aesthetic.

## Features
- **Two Modes**: Seamlessly switch between Monthly SIP and one-time Lumpsum calculations.
- **Live Recalculation**: See results instantly as you drag the range sliders.
- **Ledger Aesthetics**: Clean, austere design using Vanilla CSS and custom styling.
- **Fully Responsive**: Optimized for desktops, tablets, and mobile screens.

## Formulas Used
The calculations follow standard financial mathematics for compound interest:

**Monthly SIP Formula:**
`Maturity = P × [((1 + i)^n - 1) / i] × (1 + i)`
- `P`: Monthly investment amount
- `i`: Monthly interest rate (Annual Rate / 12 / 100)
- `n`: Total number of months (Years × 12)
*Invested Amount = P × n*

**Lumpsum Formula:**
`Maturity = P × (1 + R)^n`
- `P`: Principal (Total investment)
- `R`: Annual interest rate (Rate / 100)
- `n`: Time period in years
*Invested Amount = P*

## Tech Stack
- React 18
- Vite
- Vanilla CSS

## How to Run Locally

1. Clone or download the repository.
2. Ensure you have Node.js installed.
3. Install dependencies:
   ```bash
   npm install
   ```
4. Start the development server:
   ```bash
   npm run dev
   ```
5. Open your browser to the local URL provided by Vite (usually `http://localhost:5173`).

