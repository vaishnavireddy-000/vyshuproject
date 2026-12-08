import { describe, it, expect } from "vitest";
import { analyzeMessage } from "../detector/messageDetector.js";
import { analyzeUrl } from "../detector/urlDetector.js";
import { DEMO_EXAMPLES } from "../detector/sampleData.js";

describe("Message Scam Detection Engine", () => {
  it("should detect bank OTP harvesting and flag as High Risk", () => {
    const bankOtpMsg = "Dear user, SBI Netbanking blocked! Verify KYC urgently. Reply with your OTP within 15 minutes.";
    const result = analyzeMessage(bankOtpMsg);

    expect(result.score).toBeGreaterThanOrEqual(60);
    expect(result.category).toBe("High Risk");
    expect(result.warnings.length).toBeGreaterThanOrEqual(2);
    expect(result.warnings.some(w => w.ruleId === "CREDENTIAL_HARVEST_OTP")).toBe(true);
    expect(result.warnings.some(w => w.ruleId === "URGENT_ACCOUNT_THREAT")).toBe(true);
  });

  it("should detect remote access tools with critical urgency", () => {
    const msg = "Customer care: Install AnyDesk app immediately to resolve your refund problem.";
    const result = analyzeMessage(msg);

    expect(result.score).toBeGreaterThanOrEqual(45);
    expect(result.warnings.some(w => w.ruleId === "REMOTE_ACCESS_APP")).toBe(true);
  });

  it("should detect UPI PIN / advance job fee fraud", () => {
    const msg = "Pay registration fee of Rs 500 and enter your UPI PIN to receive salary.";
    const result = analyzeMessage(msg);

    expect(result.score).toBeGreaterThanOrEqual(60);
    expect(result.warnings.some(w => w.ruleId === "CREDENTIAL_UPI_PIN")).toBe(true);
    expect(result.warnings.some(w => w.ruleId === "ADVANCE_FEE_DEMAND")).toBe(true);
  });

  it("should classify legitimate delivery messages as Low Risk without claiming 100% safety", () => {
    const benignMsg = "Your package is arriving today via BlueDart. Track online at bluedart.com. No payment required.";
    const result = analyzeMessage(benignMsg);

    expect(result.score).toBeLessThan(30);
    expect(result.category).toBe("Low Risk");
    expect(result.disclaimer).toBeDefined();
    // Verify it doesn't declare absolute safety
    expect(result.disclaimer.toLowerCase()).toContain("never assume");
  });

  it("should reject empty inputs gracefully", () => {
    expect(() => analyzeMessage("")).toThrow("Message text must not be empty.");
    expect(() => analyzeMessage("   ")).toThrow("Message text must not be empty.");
  });

  it("should keep score strictly between 0 and 100", () => {
    // Extreme composite spam
    const superScam = "URGENT! CBI arrest warrant! Account blocked! Install AnyDesk, pay registration fee Rs 5000, send OTP and UPI PIN within 10 mins bit.ly/test! Guaranteed profit 100%!";
    const result = analyzeMessage(superScam);

    expect(result.score).toBeLessThanOrEqual(100);
    expect(result.score).toBeGreaterThanOrEqual(0);
  });
});

describe("URL Heuristic Safety Engine", () => {
  it("should flag raw IP addresses and unencrypted HTTP as High Risk", () => {
    const rawIpUrl = "http://192.168.1.100:8080/banking/login";
    const result = analyzeUrl(rawIpUrl);

    expect(result.score).toBeGreaterThanOrEqual(60);
    expect(result.category).toBe("High Risk");
    expect(result.warnings.some(w => w.ruleId === "IP_ADDRESS_HOSTNAME")).toBe(true);
    expect(result.warnings.some(w => w.ruleId === "UNENCRYPTED_HTTP")).toBe(true);
  });

  it("should detect brand lookalike / typosquatting", () => {
    const result = analyzeUrl("https://paypa1-security-verify.com/login");

    expect(result.score).toBeGreaterThanOrEqual(45);
    expect(result.warnings.some(w => w.ruleId === "TYPOSQUATTING_BRAND")).toBe(true);
  });

  it("should detect known URL shorteners", () => {
    const result = analyzeUrl("https://bit.ly/claim-reward-now");

    expect(result.warnings.some(w => w.ruleId === "URL_SHORTENER")).toBe(true);
  });

  it("should safely handle malformed URLs without crashing", () => {
    const result = analyzeUrl("htp://///not-a-valid-url-at-all::::");
    expect(result.isValid).toBe(false);
    expect(result.category).toBe("High Risk");
  });
});

describe("Demo Examples Integrity", () => {
  it("should have at least 6 demo examples covering expected scam and benign types", () => {
    expect(DEMO_EXAMPLES.length).toBeGreaterThanOrEqual(6);
    expect(DEMO_EXAMPLES.some(e => e.id === "demo-bank-otp")).toBe(true);
    expect(DEMO_EXAMPLES.some(e => e.id === "demo-job-fee")).toBe(true);
    expect(DEMO_EXAMPLES.some(e => e.id === "demo-invest-return")).toBe(true);
    expect(DEMO_EXAMPLES.some(e => e.id === "demo-lottery-prize")).toBe(true);
    expect(DEMO_EXAMPLES.some(e => e.id === "demo-account-security")).toBe(true);
    expect(DEMO_EXAMPLES.some(e => e.id === "demo-normal-delivery")).toBe(true);
  });
});
