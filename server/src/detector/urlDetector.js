/**
 * Safe offline URL heuristic analyzer.
 * NEVER makes outgoing network requests, visits, or downloads content from submitted URLs.
 */

// Known URL shorteners
const KNOWN_SHORTENERS = new Set([
  "bit.ly", "tinyurl.com", "t.co", "ow.ly", "is.gd", "buff.ly", "adf.ly",
  "bit.do", "cutt.ly", "rb.gy", "shorturl.at", "tiny.cc", "s.id", "soo.gd"
]);

// High-abuse TLDs frequently seen in bulk disposable phishing
const HIGH_RISK_TLDS = new Set([
  ".top", ".xyz", ".club", ".work", ".vip", ".live", ".stream", ".click",
  ".cam", ".fit", ".rest", ".bar", ".gq", ".cf", ".tk", ".ml", ".ga"
]);

// Suspicious sensitive tokens in hostname or path
const PHISHING_KEYWORDS = [
  "login", "signin", "verify", "verification", "secure", "security",
  "banking", "netbanking", "kyc", "update", "confirm", "wallet",
  "support", "password", "credential", "unblock", "suspended",
  "lottery", "bonus", "reward", "refund", "claim", "free-gift"
];

// Target brand names commonly spoofed
const SPOOFED_BRANDS = [
  "paypal", "google", "apple", "microsoft", "amazon", "netflix",
  "sbi", "hdfc", "icici", "axisbank", "paytm", "phonepe", "bhim"
];

/**
 * Safely parse and inspect a URL using purely offline heuristics.
 * @param {string} rawInput - Submitted URL string
 * @returns {object} Analysis result
 */
export function analyzeUrl(rawInput) {
  if (!rawInput || typeof rawInput !== "string" || rawInput.trim().length === 0) {
    throw new Error("URL must not be empty.");
  }

  let input = rawInput.trim();

  // Check if user provided an explicit protocol like 'htp://', 'ftp://', or 'javascript:'
  const hasScheme = /^[a-zA-Z][a-zA-Z0-9+.-]*:\/\//.test(input);
  if (!hasScheme) {
    hadNoScheme = true;
    input = "http://" + input;
  }

  let parsedUrl;
  try {
    parsedUrl = new URL(input);
    // If protocol is not standard http/https or hostname is invalid, treat as malformed
    if (parsedUrl.protocol !== "http:" && parsedUrl.protocol !== "https:") {
      throw new Error(`Unsupported or invalid protocol: ${parsedUrl.protocol}`);
    }
    if (!parsedUrl.hostname || (!parsedUrl.hostname.includes(".") && parsedUrl.hostname !== "localhost" && !/^(\d{1,3}\.){3}\d{1,3}$/.test(parsedUrl.hostname))) {
      throw new Error("Invalid hostname structure");
    }
  } catch (err) {
    return {
      isValid: false,
      score: 85,
      category: "High Risk",
      badgeColor: "red",
      hostname: "Invalid Format",
      protocol: "unknown",
      warningCount: 1,
      warnings: [{
        ruleId: "MALFORMED_URL",
        name: "Malformed or Invalid URL Structure",
        severity: "high",
        weight: 85,
        matchedSnippet: rawInput.slice(0, 60),
        explanation: "The submitted input cannot be parsed as a standard valid web URL. Malformed or obfuscated URLs are often used to conceal real attack destinations.",
        recommendation: "Do not attempt to open this link in any browser."
      }],
      securityNotes: [
        "Offline heuristic assessment only.",
        "Unable to parse standard domain or protocol."
      ],
      disclaimer: "Offline heuristic evaluation only. This tool never connects to the target URL.",
      analyzedAt: new Date().toISOString()
    };
  }

  const warnings = [];
  let rawScore = 0;
  const hostname = parsedUrl.hostname.toLowerCase();
  const pathname = parsedUrl.pathname.toLowerCase();
  const fullPath = (hostname + pathname + parsedUrl.search).toLowerCase();

  // Check 1: Insecure HTTP protocol
  if (parsedUrl.protocol === "http:") {
    warnings.push({
      ruleId: "UNENCRYPTED_HTTP",
      name: "Unencrypted Connection (HTTP)",
      severity: "medium",
      weight: 20,
      matchedSnippet: "http://",
      explanation: "This link uses unencrypted plain HTTP. Any data transmitted (passwords, payment info) can be intercepted on the network.",
      recommendation: "Never submit personal or financial credentials on an unencrypted HTTP page. Note: While HTTPS encrypts traffic, HTTPS alone does NOT prove a website is legitimate."
    });
    rawScore += 20;
  }

  // Check 2: Raw IP address used as hostname
  const ipV4Regex = /^(\d{1,3}\.){3}\d{1,3}$/;
  if (ipV4Regex.test(hostname)) {
    warnings.push({
      ruleId: "IP_ADDRESS_HOSTNAME",
      name: "Raw IP Address Used as Hostname",
      severity: "critical",
      weight: 45,
      matchedSnippet: hostname,
      explanation: "Legitimate businesses use registered domain names (e.g., example.com), not raw numeric IP addresses. IP addresses are heavily used by phishing kits and temporary attack servers.",
      recommendation: "Do not visit websites hosted on raw IP addresses unless you are an IT administrator accessing private internal hardware."
    });
    rawScore += 45;
  }

  // Check 3: Known URL shortener
  if (KNOWN_SHORTENERS.has(hostname)) {
    warnings.push({
      ruleId: "URL_SHORTENER",
      name: "Shortened URL Masking Destination",
      severity: "medium",
      weight: 25,
      matchedSnippet: hostname,
      explanation: `The domain '${hostname}' is a URL shortening service that conceals the ultimate destination page, preventing you from evaluating the actual website domain beforehand.`,
      recommendation: "Avoid opening shortened links from unknown senders. You can use preview services or expanders to safely view the destination."
    });
    rawScore += 25;
  }

  // Check 4: Suspicious Lookalike / Typosquatting / Digit Leet Substitutions
  // e.g. paypa1, g00gle, micros0ft
  const leetPatterns = [
    { regex: /paypa[1l|i]/i, brand: "PayPal" },
    { regex: /g00gle|go0gle|goog1e/i, brand: "Google" },
    { regex: /app1e|appie/i, brand: "Apple" },
    { regex: /sb[1i]-?online|onlinesb[1i]/i, brand: "State Bank of India" },
    { regex: /hdfc-?(verify|kyc|portal|bank)/i, brand: "HDFC Bank" },
    { regex: /netf1ix|netflx/i, brand: "Netflix" }
  ];

  for (const { regex, brand } of leetPatterns) {
    if (regex.test(hostname)) {
      warnings.push({
        ruleId: "TYPOSQUATTING_BRAND",
        name: `Brand Lookalike / Typosquatting (${brand})`,
        severity: "critical",
        weight: 45,
        matchedSnippet: hostname,
        explanation: `The hostname mimics ${brand} using visually similar characters or hyphens. Attackers register lookalike domains to trick victims into credential phishing.`,
        recommendation: `Check the exact domain spelling. The official address for ${brand} does not use substitute numbers or hyphenated add-ons.`
      });
      rawScore += 45;
      break;
    }
  }

  // Check 5: Excessive subdomains (e.g. sbi.netbanking.update.account.evil.com)
  const domainParts = hostname.split(".");
  if (domainParts.length >= 4 && !ipV4Regex.test(hostname)) {
    warnings.push({
      ruleId: "EXCESSIVE_SUBDOMAINS",
      name: "Unusually Deep Subdomain Structure",
      severity: "medium",
      weight: 25,
      matchedSnippet: hostname,
      explanation: `Hostname contains ${domainParts.length} domain levels. Scammers often stack subdomains like 'bank.security.verify' in front of an unrelated root domain to mislead users on mobile screens.`,
      recommendation: `Look at the root domain (the very last two parts before the path, e.g. '${domainParts.slice(-2).join(".")}'), which is the actual entity controlling the site.`
    });
    rawScore += 25;
  }

  // Check 6: High-abuse TLD combined with sensitive terms
  const matchedTld = Array.from(HIGH_RISK_TLDS).find(tld => hostname.endsWith(tld));
  const hasPhishingWord = PHISHING_KEYWORDS.some(kw => fullPath.includes(kw));

  if (matchedTld && hasPhishingWord) {
    warnings.push({
      ruleId: "SUSPICIOUS_TLD_AND_KEYWORD",
      name: "High-Risk Top-Level Domain with Sensitive Keywords",
      severity: "high",
      weight: 35,
      matchedSnippet: `${hostname} (TLD: ${matchedTld})`,
      explanation: `The domain uses an inexpensive/high-abuse extension (${matchedTld}) alongside security or banking terms, a pattern strongly correlated with automated phishing campaigns.`,
      recommendation: "Exercise extreme caution. Mainstream financial institutions rarely host customer login portals on generic cheap TLDs."
    });
    rawScore += 35;
  } else if (matchedTld) {
    warnings.push({
      ruleId: "HIGH_RISK_TLD",
      name: `High-Risk Top-Level Domain (${matchedTld})`,
      severity: "low",
      weight: 15,
      matchedSnippet: matchedTld,
      explanation: `The extension '${matchedTld}' is statistically over-represented in disposable phishing and spam campaigns, though benign sites also use it.`,
      recommendation: "Verify the sender and verify domain reputation before proceeding."
    });
    rawScore += 15;
  }

  // Check 7: Phishing keywords in hostname
  const matchedKeywordsInHost = PHISHING_KEYWORDS.filter(kw => hostname.includes(kw));
  if (matchedKeywordsInHost.length > 0 && !warnings.some(w => w.ruleId === "TYPOSQUATTING_BRAND")) {
    warnings.push({
      ruleId: "SENSITIVE_KEYWORD_IN_HOST",
      name: "Sensitive Action Keyword in Domain Name",
      severity: "medium",
      weight: 20,
      matchedSnippet: matchedKeywordsInHost.join(", "),
      explanation: `The domain contains words like '${matchedKeywordsInHost.slice(0, 3).join(", ")}'. Phishers frequently include words like 'verify', 'update', or 'kyc' in domain names to simulate official security portals.`,
      recommendation: "Do not enter login credentials or personal details on websites using hyphenated verification names."
    });
    rawScore += 20;
  }

  // Cap score between 0 and 100
  const score = Math.min(100, Math.max(0, rawScore));

  let category = "Low Risk";
  let badgeColor = "green";
  if (score >= 60) {
    category = "High Risk";
    badgeColor = "red";
  } else if (score >= 30) {
    category = "Medium Risk";
    badgeColor = "amber";
  }

  return {
    isValid: true,
    score,
    category,
    badgeColor,
    url: rawInput,
    parsed: {
      protocol: parsedUrl.protocol,
      hostname: parsedUrl.hostname,
      pathname: parsedUrl.pathname,
      search: parsedUrl.search
    },
    warningCount: warnings.length,
    warnings,
    securityNotes: [
      "Offline heuristic assessment only — no connection was made to the target server.",
      "HTTPS indicates encryption in transit; it does NOT certify that the domain operator is trustworthy.",
      "This engine does not query live third-party blacklist APIs."
    ],
    disclaimer: "This URL analysis is an offline heuristic evaluation. Absence of detected patterns does not guarantee the URL is harmless. Never open unexpected links from untrusted sources.",
    analyzedAt: new Date().toISOString()
  };
}
