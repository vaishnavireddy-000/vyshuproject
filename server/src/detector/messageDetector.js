/**
 * Transparent rule-based message scam detection engine.
 * Evaluates messages against known cyber fraud patterns and calculates a heuristic risk score.
 */

// Heuristic rule definitions
export const MESSAGE_RULES = [
  {
    id: "REMOTE_ACCESS_APP",
    name: "Remote Access Application Request",
    severity: "critical",
    weight: 45,
    pattern: /\b(anydesk|teamviewer|quicksupport|rustdesk|screen\s*share|airdroid|zoho\s*assist)\b/i,
    explanation: "Legitimate institutions will never ask you to install remote-control or screen-sharing apps. Scammers use these to take over your device and siphon funds.",
    recommendation: "Never install remote desktop software upon request. If already installed, disconnect your internet and uninstall the app immediately."
  },
  {
    id: "CREDENTIAL_HARVEST_OTP",
    name: "OTP or Verification Code Request",
    severity: "high",
    weight: 35,
    pattern: /\b(otp|one[- ]time[- ]password|verification code|security code|auth code|6[- ]digit code)\b/i,
    contextPattern: /\b(shar(e|ing)|send(ing)?|provid(e|ing)|reply\s*(with)?|enter(ing)?|forward(ing)?|giv(e|ing)|submit(ting)?|sms)\b/i,
    explanation: "One-Time Passwords (OTPs) are confidential security credentials. Banks and genuine services will never ask you to share or reply with an OTP.",
    recommendation: "Never share an OTP with anyone under any circumstances, even if the sender claims to be a bank official or fraud investigator."
  },
  {
    id: "CREDENTIAL_UPI_PIN",
    name: "UPI PIN / Banking Credential Solicitation",
    severity: "critical",
    weight: 40,
    pattern: /\b(upi\s*pin|mpin|atm\s*pin|card\s*pin|cvv|net\s*banking\s*password|internet\s*banking\s*password|card\s*expiry)\b/i,
    explanation: "Remember the golden rule of UPI: You NEVER need to enter your UPI PIN to receive money. UPI PIN is only used for sending money or debiting your account.",
    recommendation: "Do not enter your UPI PIN, MPIN, or CVV. If you have entered it anywhere, immediately freeze your card/account via your banking app."
  },
  {
    id: "URGENT_ACCOUNT_THREAT",
    name: "Urgent Threat of Account Suspension or Block",
    severity: "high",
    weight: 25,
    pattern: /\b((account|netbanking|net\s*banking|card|access|sim|electricity|service)\s*(is\s*suspended|will\s*be\s*(blocked|suspended|deactivated|closed|frozen)|suspended|blocked|freeze|expir)|kyc\s*(is\s*expired|update|urgently?|pending|freeze|block|deactivat|verif))\b/i,
    explanation: "Scammers trigger panic by warning that your bank account, electricity, SIM card, or PAN will be suspended unless you act urgently.",
    recommendation: "Do not panic or rush. Check your official banking portal or call your branch directly using phone numbers from official websites."
  },
  {
    id: "LEGAL_ARREST_COERCION",
    name: "Legal Coercion / Police / Arrest Threat",
    severity: "critical",
    weight: 35,
    pattern: /\b(arrest\s*warrant|cbi|police\s*department|customs\s*officer|enforcement\s*directorate|trai|narcotics|digital\s*arrest|court\s*summons|legal\s*action|money\s*laundering\s*case)\b/i,
    explanation: "So-called 'Digital Arrests' or police summons sent via WhatsApp, SMS, or Skype are 100% fraudulent. Law enforcement agencies never arrest or summon people via text messages or video calls.",
    recommendation: "Hang up or ignore the message. Call the official National Cyber Crime Helpline at 1930 immediately."
  },
  {
    id: "UNREALISTIC_RETURNS",
    name: "Unrealistic Guaranteed Investment Returns",
    severity: "high",
    weight: 30,
    pattern: /\b(guaranteed\s*(return|profit|income)|double\s*your\s*money|100%\s*(safe|profit)|zero\s*risk\s*(invest|profit)|earn\s*(₹|\$|rs\.?)\s*\d{3,}\s*(daily|per\s*day|hourly))\b/i,
    explanation: "No legitimate financial instrument or regulated market offers guaranteed high returns with zero risk. Such promises indicate Ponzi or crypto investment fraud.",
    recommendation: "Avoid sending money to unverified individuals, private UPI IDs, or cryptocurrency wallets offering guaranteed returns."
  },
  {
    id: "ADVANCE_FEE_DEMAND",
    name: "Advance Fee / Registration Charges",
    severity: "high",
    weight: 30,
    pattern: /\b((registration|processing|courier|security|clearance|refundable)\s*fee|pay\s*(₹|\$|rs\.?)\s*\d+.*(to claim|to receive|for interview|job offer|joining kit|to unlock))\b/i,
    explanation: "Genuine employers, government schemes, and lottery organizers never ask candidates or winners to pay upfront fees or refundable deposits.",
    recommendation: "Never pay money to get a job offer, release a prize, or receive payment. Genuine employers never charge job application fees."
  },
  {
    id: "FAKE_LOTTERY_PRIZE",
    name: "Unsolicited Prize / Lottery Claim",
    severity: "high",
    weight: 25,
    pattern: /\b(congratulations.*(won|selected|winner)|won\s*(₹|\$|rs\.?|crore|lakh|car|iphone|cash)|lottery\s*number|lucky\s*draw\s*winner|kbc\s*lucky)\b/i,
    explanation: "You cannot win a lottery or contest you never purchased a ticket for. Fraudsters bait victims with sudden prize claims to extort 'processing fees'.",
    recommendation: "Delete the message. Do not call numbers or open links attached to unexpected prize notifications."
  },
  {
    id: "TIME_PRESSURE_URGENCY",
    name: "Artificial Time Pressure / Countdown",
    severity: "medium",
    weight: 15,
    pattern: /\b(within\s*(10|15|30|60|1|2|24)\s*(mins?|minutes?|hours?)|immediate(ly)?|act\s*now|last\s*chance|expires?\s*today|final\s*warning)\b/i,
    explanation: "Scammers create artificial urgency to prevent you from calmly verifying the claim or consulting family and experts.",
    recommendation: "Take your time. High-pressure demands to act 'within minutes' are a classic psychological manipulation tactic."
  },
  {
    id: "IMPERSONATION_AUTHORITY",
    name: "Financial Institution or Agency Impersonation",
    severity: "medium",
    weight: 15,
    pattern: /\b(state\s*bank|sbi|hdfc|icici|axis\s*bank|punjab\s*national|rbi|reserve\s*bank|income\s*tax\s*department|speed\s*post|india\s*post|courier\s*service)\b/i,
    contextPattern: /\b(dear\s*customer|user|update|click|verify|pending|link|failed|deliver)\b/i,
    explanation: "Scammers frequently spoof names of trusted banks and public departments to establish false trust.",
    recommendation: "Verify any communication by checking official mobile apps or contacting your bank branch directly."
  },
  {
    id: "SUSPICIOUS_SHORT_URL",
    name: "Shortened or Suspicious Link",
    severity: "medium",
    weight: 15,
    pattern: /\b(bit\.ly|tinyurl\.com|t\.co|is\.gd|cutt\.ly|rb\.gy|shorturl\.at|ow\.ly|wa\.me)\/[a-zA-Z0-9_\-]+/i,
    explanation: "Shortened links hide the actual destination domain, making it impossible to see where the URL leads until it is too late.",
    recommendation: "Do not click shortened links sent via SMS or messaging apps. Type official web addresses manually in your browser."
  },
  {
    id: "UNOFFICIAL_APK",
    name: "Direct APK / App Sideloading Lure",
    severity: "high",
    weight: 35,
    pattern: /\b(\.apk\b|download\s*(our|the|this)?\s*app\s*from|install\s*app\s*via\s*link)\b/i,
    explanation: "Downloading and installing APK files directly from links or chat messages bypasses security safeguards and installs banking trojans.",
    recommendation: "Only install apps from official stores (Google Play Store, Apple App Store). Never sideload APKs sent via WhatsApp or SMS."
  },
  {
    id: "DELIVERY_UPDATE_TRAP",
    name: "Delivery / Parcel Failure Address Trap",
    severity: "medium",
    weight: 20,
    pattern: /\b(package|parcel|shipment|delivery)\s*(cannot\s*be\s*delivered|failed|pending|on\s*hold).*(update\s*address|pay\s*redelivery|confirm\s*details|click\s*link)\b/i,
    explanation: "Smishing messages claiming a package cannot be delivered are used to trick victims into entering credit card details or paying nominal 'redelivery fees'.",
    recommendation: "Track packages directly on the retailer or carrier's official application, never through links in unexpected text messages."
  }
];

/**
 * Analyze a message text and return structured risk evaluation.
 * @param {string} text - Message to inspect
 * @returns {object} Analysis result
 */
export function analyzeMessage(text) {
  if (!text || typeof text !== "string" || text.trim().length === 0) {
    throw new Error("Message text must not be empty.");
  }

  const cleanText = text.trim();
  const matchedWarnings = [];
  let rawScore = 0;

  for (const rule of MESSAGE_RULES) {
    const mainMatch = cleanText.match(rule.pattern);
    if (!mainMatch) continue;

    // Check optional secondary context requirement
    if (rule.contextPattern && !rule.contextPattern.test(cleanText)) {
      continue;
    }

    // Extract relevant snippet for transparency
    const matchIndex = mainMatch.index ?? 0;
    const start = Math.max(0, matchIndex - 20);
    const end = Math.min(cleanText.length, matchIndex + mainMatch[0].length + 20);
    const snippet = (start > 0 ? "..." : "") + cleanText.slice(start, end).trim() + (end < cleanText.length ? "..." : "");

    matchedWarnings.push({
      ruleId: rule.id,
      name: rule.name,
      severity: rule.severity,
      weight: rule.weight,
      matchedSnippet: snippet,
      patternFound: mainMatch[0],
      explanation: rule.explanation,
      recommendation: rule.recommendation
    });

    rawScore += rule.weight;
  }

  // Multi-indicator compounding: If 3 or more distinct indicators are present, add a synergy penalty
  if (matchedWarnings.length >= 3) {
    rawScore += 15;
  }

  // Cap score precisely between 0 and 100
  const score = Math.min(100, Math.max(0, rawScore));

  // Determine category
  let category = "Low Risk";
  let badgeColor = "green";
  if (score >= 60) {
    category = "High Risk";
    badgeColor = "red";
  } else if (score >= 30) {
    category = "Medium Risk";
    badgeColor = "amber";
  }

  // Privacy-conscious snippet (truncated summary without sensitive info)
  const privacySummary = cleanText.length > 80 
    ? cleanText.slice(0, 77) + "..." 
    : cleanText;

  // Compile general recommendations based on findings
  const generalRecommendations = [];
  if (matchedWarnings.some(w => w.ruleId === "REMOTE_ACCESS_APP")) {
    generalRecommendations.push("Critical: Reject any request to install Anydesk, TeamViewer, or QuickSupport.");
  }
  if (matchedWarnings.some(w => w.ruleId === "CREDENTIAL_HARVEST_OTP" || w.ruleId === "CREDENTIAL_UPI_PIN")) {
    generalRecommendations.push("Never divulge OTPs, passwords, or UPI PINs to anyone.");
  }
  if (matchedWarnings.some(w => w.ruleId === "LEGAL_ARREST_COERCION")) {
    generalRecommendations.push("Report immediately to Cybercrime helpline 1930; police never conduct digital arrests.");
  }
  if (generalRecommendations.length === 0) {
    if (score >= 30) {
      generalRecommendations.push("Exercise strong caution; verify this communication directly with official channels before responding.");
    } else {
      generalRecommendations.push("No immediate red flags detected, but always stay vigilant with unexpected communications.");
    }
  }

  return {
    score,
    category,
    badgeColor,
    warningCount: matchedWarnings.length,
    warnings: matchedWarnings,
    privacySummary,
    generalRecommendations,
    disclaimer: "This risk score is a heuristic indicator produced by transparent rule matching, not a statistically guaranteed probability. Automated analysis may produce false positives and false negatives. Never assume an unflagged message is definitely safe.",
    analyzedAt: new Date().toISOString()
  };
}
