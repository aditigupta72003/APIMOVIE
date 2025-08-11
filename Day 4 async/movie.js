function screeningSummary(rating, ages, withAdultFlags) {
  // Step 1: Validate input lengths
  if (ages.length !== withAdultFlags.length) {
    return "BAD_INPUT";
  }

  const result = {
    ok: 0,
    blocked: 0,
    reasons: {
      BAD_AGE: 0,
      UA_NEEDS_12_OR_ADULT: 0,
      A_NEEDS_18: 0,
      UNKNOWN_RATING: 0
    }
  };

  // Step 2: Loop through ages and flags
  for (let i = 0; i < ages.length; i++) {
    const age = ages[i];
    const withAdult = withAdultFlags[i];

    if (typeof age !== "number" || age < 0) {
      result.blocked++;
      result.reasons.BAD_AGE++;
      continue;
    }

    if (rating === "U") {
      result.ok++;
    }

    else if (rating === "UA") {
      if (age >= 12 || withAdult) {
        result.ok++;
      } else {
        result.blocked++;
        result.reasons.UA_NEEDS_12_OR_ADULT++;
      }
    }

    else if (rating === "A") {
      if (age >= 18) {
        result.ok++;
      } else {
        result.blocked++;
        result.reasons.A_NEEDS_18++;
      }
    }

    else {
      // Unknown rating
      result.blocked++;
      result.reasons.UNKNOWN_RATING++;
    }
  }

  return result;
}
const rating = "UA";
const ages = [10, 12, 17, 18, 7];
const withAdultFlags = [true, false, false, false, false];

console.log(screeningSummary(rating, ages, withAdultFlags));
