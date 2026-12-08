/**
 * Predefined safe synthetic demonstration examples.
 * All data is purely fictional and designed to demonstrate detection heuristics.
 */
export const DEMO_EXAMPLES = [
  {
    id: "demo-bank-otp",
    title: "Fake Bank OTP Request",
    category: "Banking Fraud",
    type: "message",
    content: "Dear Customer, Your SBI NetBanking access is suspended due to unverified KYC. To avoid permanent block within 2 hours, verify your identity immediately. Reply with your received 6-digit OTP to +91-9876543210 or click http://sbi-kyc-verify-portal.net/unlock",
    description: "Classic bank impersonation combining urgency, KYC threats, OTP harvesting, and an unverified domain."
  },
  {
    id: "demo-job-fee",
    title: "Part-time Job Advance Fee Scam",
    category: "Employment Scam",
    type: "message",
    content: "Congratulations! You have been selected for Amazon Work From Home Assistant. Earn ₹3,500 daily just by reviewing products and liking YouTube videos. To confirm your joining kit and employee ID, pay a refundable registration fee of ₹999 via UPI to hr-deposit@fakeupi immediately.",
    description: "Common task/work-from-home fraud asking for an upfront registration fee with unrealistic daily income."
  },
  {
    id: "demo-invest-return",
    title: "Guaranteed High Return Investment",
    category: "Investment Fraud",
    type: "message",
    content: "EXCLUSIVE CRYPTO WEALTH: Join our VIP Telegram channel today! Invest ₹10,000 and get guaranteed return of ₹50,000 in 24 hours. 100% zero risk profit guaranteed by international trading bots. Limited slots remaining, contact @CryptoBossAdmin now!",
    description: "Unrealistic promised returns, zero risk claims, and high-pressure artificial scarcity."
  },
  {
    id: "demo-lottery-prize",
    title: "Fake Prize / Lucky Draw Claim",
    category: "Lottery Scam",
    type: "message",
    content: "You have won 1st prize in Kaun Banega Crorepati Lucky Draw of ₹25,00,000! Your lottery number is KBC-8891. To claim your cash prize directly in your bank account, please pay government processing tax of ₹4,500 by clicking bit.ly/kbc-tax-pay.",
    description: "Unsolicited prize notification demanding an upfront tax/processing fee with a shortened URL."
  },
  {
    id: "demo-account-security",
    title: "Suspicious Account Security Link",
    category: "Credential Harvesting",
    type: "url",
    content: "http://192.168.1.105:8080/secure-login/paypal-update/account-verification.php?user=alert",
    description: "Suspicious URL utilizing a raw IP address, unencrypted HTTP, and multiple spoofed security keywords."
  },
  {
    id: "demo-normal-delivery",
    title: "Normal Delivery Notification",
    category: "Legitimate Communication",
    type: "message",
    content: "Your BlueDart shipment with tracking number AWB-9823410 is out for delivery today with courier associate Ramesh. Track your delivery on the official BlueDart app or contact support via bluedart.com. No payment is required for this prepaid package.",
    description: "Realistic benign delivery message without urgency, credential requests, or fee demands."
  }
];
