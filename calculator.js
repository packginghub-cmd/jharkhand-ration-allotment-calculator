/**
 * Jharkhand PDS Ration Allotment Calculator
 *
 * Computes a household's monthly ration entitlement in Jharkhand
 * for the three card types: AAY, PHH and Green (JSFSS).
 *
 * Entitlement scale (DFCA Jharkhand official FAQ, verified 2026-11-11):
 *  - AAY (per card):    28 kg rice + 7 kg wheat, 1 kg chana dal,
 *                       1 kg salt, 1 kg sugar at subsidised rate
 *  - PHH (per member):  4 kg rice + 1 kg wheat, plus 1 kg chana dal
 *                       and 1 kg salt per card
 *  - Green (per member): 5 kg rice, plus 1 kg chana dal and 1 kg salt
 *                       per card
 * Grain is free under PMGKAY (since January 2023).
 *
 * Source guide: https://aaharguide.com/jharkhand/ration-card/allotment/
 * This is an independent community tool, not a government service.
 * Always confirm current distribution on aahar.jharkhand.gov.in.
 */

const ENTITLEMENT = {
  AAY: {
    basis: "per_card",
    riceKg: 28,
    wheatKg: 7,
    chanaDalKgPerCard: 1,
    saltKgPerCard: 1,
    sugarKgPerCard: 1,
  },
  PHH: {
    basis: "per_member",
    riceKgPerMember: 4,
    wheatKgPerMember: 1,
    chanaDalKgPerCard: 1,
    saltKgPerCard: 1,
    sugarKgPerCard: 0,
  },
  GREEN: {
    basis: "per_member",
    riceKgPerMember: 5,
    wheatKgPerMember: 0,
    chanaDalKgPerCard: 1,
    saltKgPerCard: 1,
    sugarKgPerCard: 0,
  },
};

/**
 * @param {"AAY"|"PHH"|"GREEN"} cardType
 * @param {number} members - number of members on the card (ignored for AAY grain)
 * @returns {{cardType:string, members:number, riceKg:number, wheatKg:number,
 *            chanaDalKg:number, saltKg:number, sugarKg:number, totalGrainKg:number}}
 */
function calculateAllotment(cardType, members) {
  const scale = ENTITLEMENT[cardType];
  if (!scale) {
    throw new Error(`Unknown card type: ${cardType}. Use AAY, PHH or GREEN.`);
  }
  const count = Number(members);
  if (!Number.isInteger(count) || count < 1 || count > 30) {
    throw new Error("Members must be a whole number between 1 and 30.");
  }

  const riceKg =
    scale.basis === "per_card" ? scale.riceKg : scale.riceKgPerMember * count;
  const wheatKg =
    scale.basis === "per_card" ? scale.wheatKg : scale.wheatKgPerMember * count;

  return {
    cardType,
    members: count,
    riceKg,
    wheatKg,
    chanaDalKg: scale.chanaDalKgPerCard,
    saltKg: scale.saltKgPerCard,
    sugarKg: scale.sugarKgPerCard,
    totalGrainKg: riceKg + wheatKg,
  };
}

// Works in the browser (window.JharkhandRationCalculator) and in Node (require).
if (typeof module !== "undefined" && module.exports) {
  module.exports = { calculateAllotment, ENTITLEMENT };
}
if (typeof window !== "undefined") {
  window.JharkhandRationCalculator = { calculateAllotment, ENTITLEMENT };
}
