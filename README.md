# Jharkhand Ration Allotment Calculator — झारखंड राशन आवंटन कैलकुलेटर

A free, no-signup calculator that tells a Jharkhand household exactly how much ration its card should receive each month — rice, wheat, chana dal and salt — for the three PDS card types: **AAY**, **PHH** and **Green (JSFSS)**.

कार्ड का प्रकार और सदस्यों की संख्या डालें, हर महीने बनने वाला राशन तुरंत दिखेगा। दुकान जाने से पहले अपना हक़ जोड़ लें।

## Monthly entitlement scale

| Card | Grain per month | Chana dal | Salt | Sugar |
|---|---|---|---|---|
| AAY (yellow) | 28 kg rice + 7 kg wheat **per card** | 1 kg/card | 1 kg/card | 1 kg/card (subsidised) |
| PHH (pink) | 4 kg rice + 1 kg wheat **per member** | 1 kg/card | 1 kg/card | — |
| Green (JSFSS) | 5 kg rice **per member** | 1 kg/card | 1 kg/card | — |

Grain is free under PMGKAY (since January 2023). Figures follow the DFCA Jharkhand official FAQ (verified 11 November 2026). The machine-readable scale is in [`data/entitlement.json`](data/entitlement.json).

**Example:** a PHH card with 4 members = 16 kg rice + 4 kg wheat + 1 kg chana dal + 1 kg salt every month.

## How to use

- **In the browser:** open `index.html` — it works offline, no build step, no dependencies.
- **As a library:**

```js
const { calculateAllotment } = require("./calculator.js");

calculateAllotment("PHH", 4);
// { cardType: "PHH", members: 4, riceKg: 16, wheatKg: 4,
//   chanaDalKg: 1, saltKg: 1, sugarKg: 0, totalGrainKg: 20 }
```

## Full guide

The calculator answers "how much should I get?" The companion guide covers the rest: whether this month's distribution is open, how to read your district's monthly report, and where to complain if you receive less — **[झारखंड राशन आवंटन गाइड — monthly distribution and allotment report guide](https://aaharguide.com/jharkhand/ration-card/allotment/)** on AaharGuide, an independent Hindi guide to Jharkhand's ration-card and PDS system (not affiliated with any government department).

## Notes and limits

- Actual distribution each month follows the Aahar portal's "Distribution Open Months" table — check [aahar.jharkhand.gov.in](https://aahar.jharkhand.gov.in/) for the current month and closing date.
- A newly added Green-card member's ration typically starts 2 months after the addition (official FAQ).
- This tool is for information only. The official portal is always the final word.

## License

MIT — free to reuse with attribution. Corrections to the entitlement figures are welcome via issues; please cite the official source.
