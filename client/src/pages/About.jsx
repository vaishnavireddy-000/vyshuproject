import React from "react";
import { Info, Shield, Lock, EyeOff, Server, Terminal, Code2, AlertTriangle, CheckCircle } from "lucide-react";

export default function About() {
  return (
    <div className="space-y-10 animate-fadeIn max-w-5xl mx-auto">
      {/* Header */}
      <div className="space-y-2">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-800 border border-slate-700 text-slate-300 text-xs font-mono font-medium">
          <Info className="w-3.5 h-3.5 text-sky-400" />
          <span>System Architecture & Privacy</span>
        </div>
        <h1 className="text-3xl font-extrabold text-white tracking-tight">
          About ScamShield AI
        </h1>
        <p className="text-slate-400 text-sm leading-relaxed">
          ScamShield AI is an open, transparent cybersecurity analysis tool designed to help citizens and internet users evaluate potential digital scams.
        </p>
      </div>

      {/* Core Privacy & Security Commitments */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="p-6 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-3">
          <div className="p-2.5 rounded-xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 w-fit">
            <EyeOff className="w-5 h-5" />
          </div>
          <h3 className="font-bold text-white text-base">Zero Credential Logging</h3>
          <p className="text-xs text-slate-400 leading-relaxed">
            The backend engine strictly processes inputs in ephemeral memory. Submitted texts, passwords, OTPs, or identifiers are never persisted to server disks, log files, or databases.
          </p>
        </div>

        <div className="p-6 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-3">
          <div className="p-2.5 rounded-xl bg-sky-500/10 text-sky-400 border border-sky-500/20 w-fit">
            <Lock className="w-5 h-5" />
          </div>
          <h3 className="font-bold text-white text-base">Client-Side Scan History</h3>
          <p className="text-xs text-slate-400 leading-relaxed">
            Scan logs exist exclusively on your device within your browser's LocalStorage. You can clear or reset this history at any time with a single click.
          </p>
        </div>

        <div className="p-6 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-3">
          <div className="p-2.5 rounded-xl bg-purple-500/10 text-purple-400 border border-purple-500/20 w-fit">
            <Server className="w-5 h-5" />
          </div>
          <h3 className="font-bold text-white text-base">No Third-Party AI Data Leaks</h3>
          <p className="text-xs text-slate-400 leading-relaxed">
            Unlike wrappers around paid external LLM APIs, ScamShield AI operates a self-contained, rule-based detection engine. Your private messages are never sent to external AI corporations.
          </p>
        </div>
      </div>

      {/* Technology Stack */}
      <div className="bg-slate-900/80 rounded-2xl border border-slate-800 p-6 space-y-4">
        <h3 className="text-base font-bold text-white flex items-center gap-2">
          <Code2 className="w-5 h-5 text-sky-400" />
          <span>Technology Architecture</span>
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-xs">
          <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-1">
            <span className="font-bold text-sky-400">Frontend Layer</span>
            <p className="text-slate-400">React 18 with Vite for ultra-fast, modern reactive UI delivery.</p>
          </div>
          <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-1">
            <span className="font-bold text-sky-400">Styling & Icons</span>
            <p className="text-slate-400">Tailwind CSS with dark cyber navy palette and Lucide React icons.</p>
          </div>
          <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-1">
            <span className="font-bold text-sky-400">Backend API</span>
            <p className="text-slate-400">Node.js with Express, input validation, CORS, and strict payload limiting.</p>
          </div>
          <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-1">
            <span className="font-bold text-sky-400">Testing Framework</span>
            <p className="text-slate-400">Vitest for automated regression testing of heuristic detection patterns.</p>
          </div>
        </div>
      </div>

      {/* GitHub Repository & Open Source Section */}
      <div className="bg-gradient-to-r from-slate-900 via-[#0d1629] to-slate-900 rounded-2xl border border-sky-900/40 p-6 flex flex-col sm:flex-row items-center justify-between gap-6 shadow-xl">
        <div className="space-y-2 text-center sm:text-left">
          <div className="inline-flex items-center gap-2 text-xs font-mono text-sky-400 bg-sky-950/60 border border-sky-800/40 px-2.5 py-0.5 rounded-full">
            <span>Open Source Project</span>
          </div>
          <h3 className="font-bold text-white text-lg">Official GitHub Repository</h3>
          <p className="text-xs text-slate-300 max-w-xl leading-relaxed">
            ScamShield AI is completely open-source. Explore the detection rule engines, contribute new scam signatures, or deploy your own local security node.
          </p>
          <div className="text-[11px] font-mono text-slate-400">
            Repository: <span className="text-sky-300 font-semibold">https://github.com/junnureddy1932/Scamsheild-AI</span>
          </div>
        </div>

        <a
          href="https://github.com/junnureddy1932/Scamsheild-AI"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2.5 px-5 py-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-white text-xs font-bold border border-slate-600 transition-all shadow-md hover:scale-[1.02] shrink-0"
        >
          <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
            <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
          </svg>
          <span>View on GitHub</span>
        </a>
      </div>

      {/* Known Limitations & Educational Disclaimer */}
      <div className="bg-amber-950/20 rounded-2xl border border-amber-800/40 p-6 space-y-3">
        <div className="flex items-center gap-2 text-amber-400">
          <AlertTriangle className="w-5 h-5" />
          <h3 className="font-bold text-base">Known Limitations & Boundaries</h3>
        </div>
        <p className="text-xs text-slate-300 leading-relaxed">
          ScamShield AI utilizes deterministic, pattern-based heuristics. While highly effective at catching recognized fraud templates (OTP requests, fake KYC warnings, digital arrest threats, advance fee scams, and URL typosquatting), heuristics possess inherent boundaries:
        </p>
        <ul className="text-xs text-slate-400 space-y-1.5 list-disc list-inside">
          <li><strong>Zero live threat intelligence:</strong> Domains are inspected offline via structural attributes; newly registered phishing domains with benign keywords may not trigger alerts.</li>
          <li><strong>Possibility of false results:</strong> Highly crafted social engineering may bypass rules, while benign urgent announcements could trigger warnings.</li>
          <li><strong>HTTPS misconception:</strong> Over 80% of modern phishing sites utilize valid free SSL/TLS certificates. HTTPS encrypts communication with the server, but does not prove the server operator is honest.</li>
        </ul>
      </div>
    </div>
  );
}
