"use client"

import { useState } from "react"
import Image from "next/image"
import { Copy, Check, Github } from "lucide-react"
import LiveBuys from "@/components/LiveBuys"

function CopyBtn({ text }: { text: string }) {
  const [ok, setOk] = useState(false)
  return (
    <button className="copy-pill" onClick={() => {
      navigator.clipboard.writeText(text)
      setOk(true)
      setTimeout(() => setOk(false), 2000)
    }}>
      <span style={{ color: "#444" }}>$</span>
      <span style={{ color: "#aaa" }}>{text}</span>
      <span style={{ marginLeft: "auto", paddingLeft: 12, color: ok ? "#888" : "#333" }}>
        {ok ? <Check size={13} /> : <Copy size={13} />}
      </span>
    </button>
  )
}

const TICKER_ITEMS = [
  { label: "WTI CRUDE",  val: "+0.00%", pos: true },
  { label: "$OILFUN",    val: "—",      pos: true },
  { label: "CFD STATUS", val: "ACTIVE", pos: true },
  { label: "BRENT",      val: "+0.00%", pos: true },
  { label: "FEES → OIL", val: "AUTO",   pos: true },
  { label: "TREASURY",   val: "OPEN",   pos: true },
  { label: "WTI CRUDE",  val: "+0.00%", pos: true },
  { label: "$OILFUN",    val: "—",      pos: true },
  { label: "CFD STATUS", val: "ACTIVE", pos: true },
  { label: "BRENT",      val: "+0.00%", pos: true },
  { label: "FEES → OIL", val: "AUTO",   pos: true },
  { label: "TREASURY",   val: "OPEN",   pos: true },
]

const HOW_IT_WORKS = [
  {
    n: "01",
    title: "Trade $OILFUN",
    desc: "Every buy and sell of $OILFUN on-chain generates a transaction fee. No extra steps, no sign-ups.",
    code: `// every swap emits a fee\nfee = amount * FEE_BPS / 10000\ntreasury.receive(fee)`,
  },
  {
    n: "02",
    title: "Fees fund the treasury",
    desc: "Collected fees flow automatically into the oilfun treasury wallet. Fully on-chain, publicly verifiable.",
    code: `treasury.balance += fee\n// transparent. always.\nConsole.log(treasury.address)`,
  },
  {
    n: "03",
    title: "Treasury opens oil CFDs",
    desc: "The treasury capital is deployed into live WTI crude oil CFD positions. Code executes. No middlemen.",
    code: `// position opens automatically\ncfd.open({\n  asset: "WTI_CRUDE",\n  size: treasury.deployable,\n})`,
  },
  {
    n: "04",
    title: "P&L accrues to holders",
    desc: "Oil CFD profits cycle back through the ecosystem — rewarding $OILFUN holders who stay in the barrel.",
    code: `if (cfd.pnl > 0) {\n  distribute(holders, pnl)\n}`,
  },
]

const FAQS = [
  {
    q: "What is $OILFUN?",
    a: "$OILFUN is a token where the transaction fees are used to actively trade oil CFDs (Contracts for Difference). You hold the token — the code does the trading.",
  },
  {
    q: "What are CFDs?",
    a: "A CFD lets you gain exposure to crude oil price movements without physically owning barrels. The oilfun treasury opens long and short WTI crude positions based on treasury capital.",
  },
  {
    q: "How are fees collected?",
    a: "A percentage of every $OILFUN buy and sell transaction is automatically sent to the treasury wallet. Fully on-chain, no manual steps.",
  },
  {
    q: "Is this live?",
    a: "oilfun is newly launched. Treasury and CFD mechanics are operational. Stats and trading history will be displayed as the protocol matures.",
  },
  {
    q: "Is the code open source?",
    a: "Yes. The treasury contracts and CFD execution logic will be open source and auditable on GitHub.",
  },
]

export default function Page() {
  const [openFaq, setOpenFaq] = useState<number | null>(null)

  return (
    <div style={{ minHeight: "100vh" }}>

      {/* ── TICKER ──────────────────────────────────────────────────────── */}
      <div className="ticker-wrap">
        <div className="ticker-inner">
          {[...TICKER_ITEMS, ...TICKER_ITEMS].map((t, i) => (
            <span key={i} className="ticker-item">
              <span style={{ color: "#333" }}>{t.label}</span>
              <span style={{ margin: "0 8px", color: "#222" }}>/</span>
              <span className={t.pos ? "pos" : "neg"}>{t.val}</span>
            </span>
          ))}
        </div>
      </div>

      {/* ── NAV ─────────────────────────────────────────────────────────── */}
      <nav>
        <div style={{ maxWidth: 1100, margin: "0 auto", padding: "0 24px", height: 56, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <Image src="/logo.png" alt="oilfun" width={28} height={28} className="pixel-logo" />
            <span style={{ fontWeight: 700, fontSize: 16, letterSpacing: "0.04em", fontFamily: "monospace" }}>
              oil<span style={{ color: "#fff" }}>fun</span>
            </span>
            <span style={{ fontSize: 10, color: "#333", marginLeft: 4, letterSpacing: "0.08em" }}>$OILFUN</span>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <a href="https://github.com/oilfun" target="_blank" rel="noopener noreferrer" className="btn-outline" style={{ padding: "6px 14px", fontSize: 12 }}>
              <Github size={13} /> GitHub
            </a>
            <a href="https://pump.fun/coin/Dbh88To1e5tHTZ1XPNFEGjMvyUE31UXkrVH4Lpr9pump" target="_blank" rel="noopener noreferrer" className="btn-white" style={{ padding: "6px 16px", fontSize: 12 }}>
              Buy $OILFUN
            </a>
          </div>
        </div>
      </nav>

      {/* ── HERO ────────────────────────────────────────────────────────── */}
      <section style={{ maxWidth: 1100, margin: "0 auto", padding: "90px 24px 70px" }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 60, alignItems: "center" }}>
          <div>
            <div className="badge" style={{ marginBottom: 24 }}>
              <span style={{ width: 6, height: 6, borderRadius: "50%", background: "#555", display: "inline-block" }} />
              Newly Launched · CFDs Active
            </div>
            <h1 style={{ fontSize: "clamp(36px,5vw,60px)", fontWeight: 800, lineHeight: 1.05, letterSpacing: "-0.02em", marginBottom: 20, fontFamily: "monospace" }}>
              Every swap<br />
              <span style={{ color: "#555" }}>funds a barrel.</span>
            </h1>
            <p style={{ fontSize: 15, color: "#666", lineHeight: 1.75, marginBottom: 32, maxWidth: 440, fontFamily: "monospace" }}>
              $OILFUN transaction fees flow directly into live WTI crude oil CFD positions.
              No manual steps. Code runs the barrel.
            </p>
            <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
              <a href="https://pump.fun/coin/Dbh88To1e5tHTZ1XPNFEGjMvyUE31UXkrVH4Lpr9pump" target="_blank" rel="noopener noreferrer" className="btn-white">Buy $OILFUN →</a>
              <a href="#how" className="btn-outline">How it works</a>
            </div>
          </div>

          {/* terminal */}
          <div className="terminal" style={{ boxShadow: "0 0 60px rgba(255,255,255,0.03)" }}>
            <div className="terminal-bar">
              <div className="terminal-dot" style={{ background: "#333" }} />
              <div className="terminal-dot" style={{ background: "#333" }} />
              <div className="terminal-dot" style={{ background: "#333" }} />
              <span className="terminal-title">oilfun-treasury · node v22</span>
            </div>
            <div className="terminal-body">
              <div><span className="t-hash">// oilfun treasury engine</span></div>
              <div style={{ marginTop: 8 }}>
                <span className="t-prompt">const </span>
                <span className="t-cmd">treasury</span>
                <span className="t-prompt"> = new </span>
                <span className="t-cmd">OilFunTreasury</span>
                <span className="t-prompt">(&#123;</span>
              </div>
              <div style={{ paddingLeft: 20 }}>
                <span className="t-flag">asset</span>
                <span className="t-prompt">: </span>
                <span className="t-str">&quot;WTI_CRUDE&quot;</span><span className="t-prompt">,</span>
              </div>
              <div style={{ paddingLeft: 20 }}>
                <span className="t-flag">feeCapture</span>
                <span className="t-prompt">: </span>
                <span className="t-cmd">true</span><span className="t-prompt">,</span>
              </div>
              <div style={{ paddingLeft: 20 }}>
                <span className="t-flag">autoTrade</span>
                <span className="t-prompt">: </span>
                <span className="t-cmd">true</span><span className="t-prompt">,</span>
              </div>
              <div><span className="t-prompt">&#125;)</span></div>
              <div style={{ marginTop: 8 }}>
                <span className="t-hash">// listen for swap fees</span>
              </div>
              <div>
                <span className="t-cmd">treasury</span>
                <span className="t-prompt">.</span>
                <span className="t-cmd">onFee</span>
                <span className="t-prompt">((</span>
                <span className="t-flag">fee</span>
                <span className="t-prompt">) =&gt; &#123;</span>
              </div>
              <div style={{ paddingLeft: 20 }}>
                <span className="t-cmd">cfd</span>
                <span className="t-prompt">.</span>
                <span className="t-cmd">deploy</span>
                <span className="t-prompt">(fee)</span>
              </div>
              <div><span className="t-prompt">&#125;)</span></div>
              <div style={{ marginTop: 8 }}>
                <span className="t-out">▶ Treasury initialized</span>
              </div>
              <div>
                <span className="t-out">▶ Watching for swap events...</span>
              </div>
              <div>
                <span className="t-out">▶ CFD engine </span>
                <span className="t-ok">READY</span>
                <span className="cursor" />
              </div>
            </div>
          </div>
        </div>
      </section>

      <hr />

      {/* ── LIVE BUYS ───────────────────────────────────────────────────── */}
      <LiveBuys />

      <hr />

      {/* ── HOW IT WORKS ────────────────────────────────────────────────── */}
      <section id="how" style={{ maxWidth: 1100, margin: "0 auto", padding: "80px 24px" }}>
        <div style={{ marginBottom: 48 }}>
          <p style={{ fontSize: 11, color: "#444", letterSpacing: "0.12em", textTransform: "uppercase", marginBottom: 12, fontFamily: "monospace" }}>
            // how_it_works.ts
          </p>
          <h2 style={{ fontSize: "clamp(26px,4vw,42px)", fontWeight: 800, letterSpacing: "-0.02em", fontFamily: "monospace" }}>
            Fees in. Oil out.
          </h2>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(480px,1fr))", gap: 16 }}>
          {HOW_IT_WORKS.map(s => (
            <div key={s.n} className="card">
              <div style={{ display: "flex", alignItems: "flex-start", gap: 16, marginBottom: 16 }}>
                <span style={{ fontFamily: "monospace", fontSize: 11, color: "#444", marginTop: 2 }}>{s.n}</span>
                <div>
                  <div style={{ fontWeight: 700, fontSize: 15, marginBottom: 6, fontFamily: "monospace" }}>{s.title}</div>
                  <div style={{ fontSize: 13, color: "#666", lineHeight: 1.65 }}>{s.desc}</div>
                </div>
              </div>
              <div className="terminal" style={{ fontSize: 12 }}>
                <div className="terminal-body" style={{ padding: "12px 16px" }}>
                  {s.code.split("\n").map((line, i) => (
                    <div key={i} style={{ color: line.startsWith("//") ? "#333" : line.includes("(") ? "#888" : "#666" }}>
                      {line}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <hr />

      {/* ── WHAT ARE CFDS ───────────────────────────────────────────────── */}
      <section style={{ maxWidth: 1100, margin: "0 auto", padding: "80px 24px" }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 60, alignItems: "center" }}>
          <div>
            <p style={{ fontSize: 11, color: "#444", letterSpacing: "0.12em", textTransform: "uppercase", marginBottom: 12, fontFamily: "monospace" }}>
              // oil_exposure.ts
            </p>
            <h2 style={{ fontSize: "clamp(24px,3.5vw,38px)", fontWeight: 800, letterSpacing: "-0.02em", marginBottom: 20, fontFamily: "monospace" }}>
              Real oil exposure.<br />
              <span style={{ color: "#444" }}>No barrels required.</span>
            </h2>
            <p style={{ color: "#666", fontSize: 14, lineHeight: 1.75, marginBottom: 20 }}>
              A <strong style={{ color: "#aaa" }}>CFD (Contract for Difference)</strong> lets you trade the price movement of crude oil
              without owning physical oil. You profit when the price moves in your favor.
            </p>
            <p style={{ color: "#666", fontSize: 14, lineHeight: 1.75 }}>
              The oilfun treasury opens WTI crude CFD positions using collected swap fees — 
              going long or short based on the treasury engine. All automatically. All on-chain verifiable.
            </p>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 3 }}>
            {[
              ["instrument",   "WTI Crude Oil CFD"],
              ["direction",    "LONG / SHORT"],
              ["source",       "$OILFUN swap fees"],
              ["execution",    "automated"],
              ["custody",      "treasury wallet"],
              ["verification", "on-chain"],
              ["middlemen",    "0"],
            ].map(([k, v]) => (
              <div key={k} style={{ display: "flex", justifyContent: "space-between", padding: "10px 0", borderBottom: "1px solid #111", fontSize: 13, fontFamily: "monospace" }}>
                <span style={{ color: "#444" }}>{k}</span>
                <span style={{ color: "#888" }}>{v}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <hr />

      {/* ── BUY ─────────────────────────────────────────────────────────── */}
      <section id="buy" style={{ maxWidth: 1100, margin: "0 auto", padding: "80px 24px" }}>
        <div style={{ textAlign: "center", marginBottom: 48 }}>
          <p style={{ fontSize: 11, color: "#444", letterSpacing: "0.12em", textTransform: "uppercase", marginBottom: 12, fontFamily: "monospace" }}>
            // get_started.sh
          </p>
          <h2 style={{ fontSize: "clamp(26px,4vw,44px)", fontWeight: 800, letterSpacing: "-0.02em", marginBottom: 12, fontFamily: "monospace" }}>
            Enter the barrel.
          </h2>
          <p style={{ color: "#555", fontSize: 14, fontFamily: "monospace" }}>
            Buy $OILFUN. Every swap funds a real oil position.
          </p>
        </div>

        <div style={{ maxWidth: 560, margin: "0 auto", display: "flex", flexDirection: "column", gap: 12 }}>
          <div className="card" style={{ textAlign: "center", padding: 32 }}>
            <div style={{ marginBottom: 20 }}>
              <Image src="/logo.png" alt="oilfun" width={52} height={52} className="pixel-logo" style={{ margin: "0 auto 16px", display: "block" }} />
              <div style={{ fontSize: 13, color: "#444", fontFamily: "monospace", marginBottom: 6 }}>contract address</div>
              <CopyBtn text="Dbh88To1e5tHTZ1XPNFEGjMvyUE31UXkrVH4Lpr9pump" />
            </div>
            <a href="https://pump.fun/coin/Dbh88To1e5tHTZ1XPNFEGjMvyUE31UXkrVH4Lpr9pump" target="_blank" rel="noopener noreferrer" className="btn-white" style={{ width: "100%", justifyContent: "center" }}>
              Buy on pump.fun →
            </a>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 3 }}>
            {[
              { label: "Token", val: "$OILFUN" },
              { label: "Network", val: "Solana" },
              { label: "Fee Usage", val: "Oil CFDs" },
              { label: "Treasury", val: "On-chain" },
            ].map(r => (
              <div key={r.label} className="card" style={{ padding: "16px 20px" }}>
                <div style={{ fontSize: 11, color: "#444", fontFamily: "monospace", marginBottom: 4 }}>{r.label}</div>
                <div style={{ fontSize: 14, fontWeight: 700, fontFamily: "monospace" }}>{r.val}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <hr />

      {/* ── FAQ ─────────────────────────────────────────────────────────── */}
      <section style={{ maxWidth: 720, margin: "0 auto", padding: "80px 24px" }}>
        <div style={{ marginBottom: 40 }}>
          <p style={{ fontSize: 11, color: "#444", letterSpacing: "0.12em", textTransform: "uppercase", marginBottom: 12, fontFamily: "monospace" }}>
            // faq.md
          </p>
          <h2 style={{ fontSize: "clamp(24px,3.5vw,36px)", fontWeight: 800, letterSpacing: "-0.02em", fontFamily: "monospace" }}>
            Questions.
          </h2>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
          {FAQS.map((f, i) => (
            <div key={i} style={{ borderBottom: "1px solid #111" }}>
              <button
                onClick={() => setOpenFaq(openFaq === i ? null : i)}
                style={{
                  width: "100%", textAlign: "left", background: "none", border: "none",
                  padding: "18px 0", cursor: "pointer", display: "flex",
                  justifyContent: "space-between", alignItems: "center", gap: 16,
                  fontFamily: "monospace",
                }}>
                <span style={{ fontSize: 14, color: "#aaa", fontWeight: 600 }}>{f.q}</span>
                <span style={{ color: "#333", flexShrink: 0, fontSize: 18 }}>{openFaq === i ? "−" : "+"}</span>
              </button>
              {openFaq === i && (
                <div style={{ paddingBottom: 18, fontSize: 13, color: "#555", lineHeight: 1.75, fontFamily: "monospace" }}>
                  {f.a}
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      <hr />

      {/* ── FOOTER ──────────────────────────────────────────────────────── */}
      <footer style={{ maxWidth: 1100, margin: "0 auto", padding: "32px 24px", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 12 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <Image src="/logo.png" alt="oilfun" width={22} height={22} className="pixel-logo" style={{ opacity: 0.5 }} />
          <span style={{ fontFamily: "monospace", fontSize: 13, color: "#333" }}>oilfun © 2026</span>
        </div>
        <div style={{ fontFamily: "monospace", fontSize: 12, color: "#2a2a2a" }}>
          not financial advice. code runs the barrel.
        </div>
        <a href="https://github.com/oilfun" target="_blank" rel="noopener noreferrer"
          style={{ fontFamily: "monospace", fontSize: 12, color: "#333", textDecoration: "none" }}
          onMouseEnter={e => (e.currentTarget.style.color = "#666")}
          onMouseLeave={e => (e.currentTarget.style.color = "#333")}>
          GitHub →
        </a>
      </footer>

    </div>
  )
}
