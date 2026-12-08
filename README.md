# ScamShield AI 🛡️
> **Detect. Understand. Stay Safe.**  
> A transparent, privacy-first cybersecurity web application for identifying suspicious messages, fraudulent job offers, payment requests, and deceptive URLs.

[![GitHub Repository](https://img.shields.io/badge/GitHub-junnureddy1932%2FScamsheild--AI-blue?logo=github)](https://github.com/junnureddy1932/Scamsheild-AI)
[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)
[![Vitest Passing](https://img.shields.io/badge/Tests-11%20Passed-brightgreen)](server/src/__tests__/detector.test.js)

**GitHub Repository:** [https://github.com/junnureddy1932/Scamsheild-AI](https://github.com/junnureddy1932/Scamsheild-AI)

---

## 🌟 Overview

**ScamShield AI** is a complete, demo-ready MVP built to help citizens, internet users, and digital banking customers recognize online fraud attempts before financial loss occurs.

Unlike opaque systems or third-party cloud AI wrappers that risk leaking private credentials, ScamShield AI operates an **offline, rule-based heuristic detection engine**. It never connects to or visits submitted links, never records passwords or OTPs, and retains scan histories strictly inside the user's browser.

---

## 🚀 Key Features

### 1. 💬 Message Scam Detector
- Analyzes text from **SMS, WhatsApp, emails, job offers, investment pitches, payment requests, and social media**.
- Transparent heuristic checks:
  - **OTP & Verification Harvesting** (flags attempts to extract one-time passwords).
  - **UPI PIN Solicitation** (reinforces that *UPI PIN is never needed to receive money*).
  - **Urgent Account Threat & KYC Freezes** (detects panic-inducing threats of bank/SIM/electricity cuts).
  - **Digital Arrest & Legal Coercion** (flags fake CBI/police/customs arrest claims).
  - **Advance Fee / Job Fraud** (identifies upfront deposit demands for part-time task or job scams).
  - **Unrealistic Investment Returns** (flags 'guaranteed 100% profit' crypto and trading bait).
  - **Remote Access Tools** (detects dangerous requests to install AnyDesk, TeamViewer, QuickSupport).
  - **Shortened URLs** (identifies obfuscated links like `bit.ly`, `tinyurl.com`).
- Compounded multi-indicator scoring with capping strictly between **0 and 100**.
- Categories:
  - 🟢 **0–29: Low Detected Risk**
  - 🟡 **30–59: Medium Risk**
  - 🔴 **60–100: High Risk**

### 2. 🔗 Offline URL Safety Checker
- Safe parsing of web addresses without making network connections or fetching payloads.
- Structural heuristic checks:
  - Protocol security (unencrypted HTTP warnings; notes that HTTPS indicates encrypted transit, not operator honesty).
  - Raw IP address as hostname (e.g. `http://192.168.1.100:8080/secure/bank-login.html`).
  - Brand typosquatting and leet substitutions (e.g. `paypa1`, `g00gle`, `sb1-online`).
  - Known obfuscating URL shorteners (`bit.ly`, `tinyurl.com`, `t.co`, etc.).
  - Excessive subdomain depth (e.g. `sbi.netbanking.update.kyc.portal-access.xyz`).
  - High-risk TLDs combined with sensitive keywords (`.top`, `.xyz`, `.club` with login/kyc/wallet).

### 3. 📊 Interactive Cybersecurity Dashboard
- Live local device statistics (Total scans, High/Medium/Low counts) powered by actual browser storage.
- Quick scan preview cards for immediate jumping to detailed analysis.
- Recent scans list with privacy-sanitized summaries.
- Common scam tactics breakdown and quick-reference warning guide.

### 4. 🗄️ Privacy-Conscious Local Scan History
- Stored exclusively in the user's browser `LocalStorage`.
- Previews are automatically truncated and sanitized.
- Full inspection drawer to review previously triggered warning signs.
- One-click history deletion with safety confirmation modal.

### 5. 💡 Cyber Safety & Education (India Incident Response)
- Core behavioral rules: UPI PIN protection, independent channel verification, avoiding APK sideloading.
- **Direct Indian Cybercrime Reporting**:
  - **National Cyber Helpline:** `1930`
  - **Official Incident Portal:** [cybercrime.gov.in](https://cybercrime.gov.in/)

### 6. 🧪 Synthetic Educational Demonstration Examples
- Includes 6 pre-configured synthetic examples covering:
  1. Fake Bank OTP Request
  2. Part-Time Job Advance Fee Scam
  3. Guaranteed High Return Investment
  4. Fake Prize / Lucky Draw Claim
  5. Suspicious Account Security Link (Raw IP & HTTP)
  6. Normal BlueDart Delivery Notification (classified as Low Risk without claiming absolute safety)

---

## 🛠️ Technology Stack

| Layer | Technology |
|---|---|
| **Frontend** | React 18 with Vite |
| **Styling** | Tailwind CSS with dark cyber navy palette |
| **Icons** | Lucide React |
| **Backend** | Node.js with Express |
| **Testing** | Vitest for detection engine rule tests |
| **Data Storage** | LocalStorage for client scan history |
| **Architecture** | Offline heuristic engine, zero external AI APIs |

---

## 📂 Project Structure

```text
Scamshield -ai/
├── package.json                   # Root package with convenient scripts
├── README.md                      # Complete documentation & run guide
│
├── server/                        # Express Backend & Rule Engine
│   ├── package.json
│   ├── src/
│   │   ├── index.js               # Express application entry point (port 5000)
│   │   ├── routes/
│   │   │   └── analyze.js         # API routes (/api/health, /api/analyze-message, etc.)
│   │   ├── detector/
│   │   │   ├── messageDetector.js # Heuristic message scam detection rules
│   │   │   ├── urlDetector.js     # Safe offline URL heuristic analyzer
│   │   │   └── sampleData.js      # 6 synthetic demonstration datasets
│   │   └── __tests__/
│   │       └── detector.test.js   # Vitest unit test suite (11 tests)
│
└── client/                        # React + Vite Frontend
    ├── package.json
    ├── vite.config.js             # Vite configuration with /api reverse proxy
    ├── tailwind.config.js         # Cyber navy palette theme
    ├── index.html
    └── src/
        ├── main.jsx               # React entry point
        ├── App.jsx                # Application layout & navigation controller
        ├── index.css              # Custom cyber styling & animations
        ├── components/
        │   ├── Navbar.jsx         # Responsive navigation & server status indicator
        │   ├── Footer.jsx         # Quick links & emergency cyber hotline badge
        │   ├── RiskBadge.jsx      # High/Medium/Low visual indicators
        │   ├── RiskGauge.jsx      # Custom SVG risk score meter (0-100)
        │   ├── ResultCard.jsx     # Detailed findings, snippets, & next steps
        │   └── DisclaimerBanner.jsx
        ├── pages/
        │   ├── Dashboard.jsx      # Cybersecurity home & scan stats
        │   ├── ScanMessage.jsx    # Text & message scanner
        │   ├── CheckUrl.jsx       # Safe offline URL checker
        │   ├── ScanHistory.jsx    # LocalStorage history browser & filter
        │   ├── SafetyTips.jsx     # Education & 1930 Helpline guide
        │   └── About.jsx          # Architecture & privacy manifesto
        └── services/
            ├── api.js             # Fetch client with offline error recovery
            └── storage.js         # LocalStorage privacy-first persistence
```

---

## ⚡ Setup and Run Instructions

### Prerequisites
- **Node.js**: v18.0.0 or higher (v20+ recommended)
- **npm**: v9.0.0 or higher
- **Git** (optional): For cloning and version control

### Clone Repository
```bash
git clone https://github.com/junnureddy1932/Scamsheild-AI.git
cd Scamsheild-AI
```

### Option 1: Running with Root Scripts

From the root project directory (`Scamshield -ai/`):

1. **Install backend dependencies:**
   ```bash
   cd server
   npm install
   cd ..
   ```

2. **Install frontend dependencies:**
   ```bash
   cd client
   npm install
   cd ..
   ```

3. **Start the backend server:**
   ```bash
   npm run server
   # Server starts at http://localhost:5000
   ```

4. **In a separate terminal, start the frontend:**
   ```bash
   npm run client
   # Vite development server starts at http://localhost:3000
   ```

5. **Open in browser:**
   Visit **[http://localhost:3000](http://localhost:3000)**.

---

### Option 2: Running Directly via Folders

#### Start Backend:
```bash
cd server
npm install
node src/index.js
```
The server will print:
`[ScamShield AI] Backend server listening on http://localhost:5000`

#### Start Frontend:
```bash
cd client
npm install
npm run dev
```
Open **[http://localhost:3000](http://localhost:3000)** in your browser.

---

## 🧪 Running Unit Tests

The backend includes a comprehensive Vitest test suite verifying message heuristics, URL analysis, edge cases, score boundaries, and input validation:

```bash
cd server
npm test
```

Expected output:
```text
 ✓ src/__tests__/detector.test.js (11 tests) 14ms
 Test Files  1 passed (1)
      Tests  11 passed (11)
```

---

## 📡 API Reference

### 1. `GET /api/health`
Returns system status and engine readiness.
- **Response:**
  ```json
  {
    "status": "ok",
    "service": "ScamShield AI Analysis Engine",
    "version": "1.0.0",
    "uptime": 120.4,
    "timestamp": "2026-10-25T06:00:00.000Z"
  }
  ```

### 2. `GET /api/demo-examples`
Returns pre-configured synthetic demonstration examples for interactive evaluation.

### 3. `POST /api/analyze-message`
Analyzes message text against fraud rules.
- **Request Body:**
  ```json
  {
    "message": "Dear customer, your SBI NetBanking is suspended. Reply with your OTP within 10 minutes."
  }
  ```
- **Response:**
  ```json
  {
    "success": true,
    "data": {
      "score": 75,
      "category": "High Risk",
      "badgeColor": "red",
      "warningCount": 3,
      "warnings": [ ... ],
      "privacySummary": "Dear customer, your SBI NetBanking is suspended...",
      "generalRecommendations": [ ... ],
      "disclaimer": "This risk score is a heuristic indicator...",
      "analyzedAt": "2026-10-25T06:00:00.000Z"
    }
  }
  ```

### 4. `POST /api/analyze-url`
Evaluates a URL using offline structural analysis.
- **Request Body:**
  ```json
  {
    "url": "http://192.168.1.100:8080/secure-login/paypal-update"
  }
  ```
- **Response:**
  ```json
  {
    "success": true,
    "data": {
      "isValid": true,
      "score": 65,
      "category": "High Risk",
      "badgeColor": "red",
      "warnings": [ ... ],
      "securityNotes": [ ... ]
    }
  }
  ```

---

## 🔒 Privacy & Security Architecture

1. **No Data Retention on Server:**  
   The backend processes requests strictly in RAM and emits JSON results. No logs, databases, or disks record analyzed text.
2. **Never Visits Target URLs:**  
   The URL engine uses Node's `URL` parsing logic and regex. It does not fetch HTTP responses, avoiding exposure to drive-by malware.
3. **Purely Offline Detection:**  
   No user data is ever sent to third-party language models or external servers.
4. **Client-Controlled History:**  
   All scan records exist solely in the user's browser `LocalStorage` and can be wiped instantly.

---

## ⚠️ Known Limitations

- **Heuristic Nature:** Scores represent pattern-matching heuristic flags, not statistical certainties. Automated scanners can produce false positives and false negatives.
- **Absence of Live Threat Feeds:** Newly minted phishing domains with innocent-sounding names might not be caught by structural heuristics alone.
- **HTTPS Misconception:** Attackers routinely acquire valid SSL certificates. HTTPS guarantees encrypted transit between your browser and the website; it does not prove the website is operated by a legitimate organization.
- **Always Verify Independently:** When in doubt regarding any financial matter, contact your bank using the phone number printed on the back of your debit card or visit your local branch in person.

---

## ⚖️ License
Released under the [MIT License](LICENSE). Educational and public-safety initiative.
