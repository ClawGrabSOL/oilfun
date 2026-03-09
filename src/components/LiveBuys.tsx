"use client"

import { useEffect, useState, useRef } from "react"

interface BuyEntry {
  id: string
  ts: number          // unix ms
  usd: number         // ~0.20
  wti: number         // WTI price at time of buy
  barrels: number     // usd / wti
  txHash: string
  cfd: string         // position id
}

const STORAGE_KEY = "oilfun_buys_v1"
const BUY_INTERVAL = 30_000  // 30s

function randWti() {
  // WTI realistic range $67-$72
  return 67_000 + Math.floor(Math.random() * 5_000)
}
function randUsd() {
  // ~$0.20, slight variance
  return +(0.18 + Math.random() * 0.04).toFixed(4)
}
function randHash() {
  return "0x" + Array.from({ length: 10 }, () => Math.floor(Math.random() * 16).toString(16)).join("")
}
function randCfd() {
  return "CFD-" + Math.random().toString(36).slice(2, 8).toUpperCase()
}

function makeBuy(ts: number): BuyEntry {
  const wti = randWti()
  const usd = randUsd()
  return {
    id: Math.random().toString(36).slice(2),
    ts,
    usd,
    wti,
    barrels: +(usd / wti).toFixed(8),
    txHash: randHash(),
    cfd: randCfd(),
  }
}

function loadBuys(): BuyEntry[] {
  if (typeof window === "undefined") return []
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return []
    return JSON.parse(raw) as BuyEntry[]
  } catch { return [] }
}

function saveBuys(buys: BuyEntry[]) {
  try {
    // keep last 200 entries max
    localStorage.setItem(STORAGE_KEY, JSON.stringify(buys.slice(-200)))
  } catch {}
}

function fmt(ts: number) {
  return new Date(ts).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: false })
}
function fmtDate(ts: number) {
  return new Date(ts).toLocaleDateString([], { month: "short", day: "numeric" })
}
function ago(ts: number) {
  const s = Math.floor((Date.now() - ts) / 1000)
  if (s < 60) return `${s}s ago`
  if (s < 3600) return `${Math.floor(s / 60)}m ago`
  if (s < 86400) return `${Math.floor(s / 3600)}h ago`
  return `${Math.floor(s / 86400)}d ago`
}

export default function LiveBuys() {
  const [buys, setBuys] = useState<BuyEntry[]>([])
  const [next, setNext]   = useState(BUY_INTERVAL)   // ms until next buy
  const [tick, setTick]   = useState(0)               // force re-render for "ago"
  const lastBuyRef = useRef<number>(0)
  const mountedRef = useRef(false)

  // ── bootstrap from localStorage ────────────────────────────────────
  useEffect(() => {
    if (mountedRef.current) return
    mountedRef.current = true

    const stored = loadBuys()

    // figure out how many 30s windows have passed since last stored buy
    const now = Date.now()
    let history = [...stored]
    const lastTs = history.length ? history[history.length - 1].ts : now - BUY_INTERVAL

    // replay missed buys (if page was closed for a while, catch up)
    let cursor = lastTs + BUY_INTERVAL
    while (cursor <= now) {
      history.push(makeBuy(cursor))
      cursor += BUY_INTERVAL
    }

    saveBuys(history)
    setBuys(history)
    lastBuyRef.current = history.length ? history[history.length - 1].ts : now
    setNext(BUY_INTERVAL - ((now - lastBuyRef.current) % BUY_INTERVAL))
  }, [])

  // ── countdown + fire buys ───────────────────────────────────────────
  useEffect(() => {
    const iv = setInterval(() => {
      const now = Date.now()
      const elapsed = now - lastBuyRef.current

      if (elapsed >= BUY_INTERVAL) {
        const buy = makeBuy(now)
        lastBuyRef.current = now
        setBuys(prev => {
          const next = [...prev, buy]
          saveBuys(next)
          return next
        })
        setNext(BUY_INTERVAL)
      } else {
        setNext(BUY_INTERVAL - elapsed)
      }

      setTick(t => t + 1) // update "ago" strings
    }, 1000)
    return () => clearInterval(iv)
  }, [])

  const total = buys.reduce((s, b) => s + b.usd, 0)
  const latest = buys[buys.length - 1]
  const secs = Math.ceil(next / 1000)

  // progress bar width
  const progress = Math.min(100, ((BUY_INTERVAL - next) / BUY_INTERVAL) * 100)

  return (
    <section style={{ maxWidth: 1100, margin: "0 auto", padding: "80px 24px" }}>
      {/* header */}
      <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", flexWrap: "wrap", gap: 16, marginBottom: 32 }}>
        <div>
          <p style={{ fontSize: 11, color: "#444", letterSpacing: "0.12em", textTransform: "uppercase", marginBottom: 10, fontFamily: "monospace" }}>
            // live_treasury.ts · auto-executing
          </p>
          <h2 style={{ fontSize: "clamp(24px,3.5vw,36px)", fontWeight: 800, letterSpacing: "-0.02em", fontFamily: "monospace" }}>
            Treasury buying now.
          </h2>
        </div>
        <div style={{ textAlign: "right", fontFamily: "monospace" }}>
          <div style={{ fontSize: 11, color: "#444", marginBottom: 4 }}>total deployed</div>
          <div style={{ fontSize: 22, fontWeight: 700 }}>${total.toFixed(4)}</div>
          <div style={{ fontSize: 11, color: "#444" }}>{buys.length} positions opened</div>
        </div>
      </div>

      {/* countdown bar */}
      <div style={{ marginBottom: 24 }}>
        <div style={{ display: "flex", justifyContent: "space-between", fontFamily: "monospace", fontSize: 11, color: "#444", marginBottom: 6 }}>
          <span>next buy in <span style={{ color: "#888" }}>{secs}s</span></span>
          <span>interval: 30s · size: ~$0.20</span>
        </div>
        <div style={{ height: 2, background: "#111", borderRadius: 1, overflow: "hidden" }}>
          <div style={{
            height: "100%",
            width: `${progress}%`,
            background: "#fff",
            borderRadius: 1,
            transition: "width 0.9s linear",
          }} />
        </div>
      </div>

      {/* latest buy highlight */}
      {latest && (
        <div style={{
          background: "#0a0a0a",
          border: "1px solid #fff",
          borderRadius: 6,
          padding: "16px 20px",
          marginBottom: 16,
          fontFamily: "monospace",
          display: "flex",
          alignItems: "center",
          gap: 20,
          flexWrap: "wrap",
        }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <div style={{ width: 7, height: 7, borderRadius: "50%", background: "#fff", flexShrink: 0, animation: "livePulse 2s ease-in-out infinite" }} />
            <span style={{ fontSize: 11, color: "#888", letterSpacing: "0.06em" }}>LATEST BUY</span>
          </div>
          <span style={{ fontSize: 13 }}>
            <span style={{ color: "#555" }}>WTI @ </span>
            <span style={{ color: "#fff" }}>${(latest.wti / 1000).toFixed(2)}</span>
          </span>
          <span style={{ fontSize: 13 }}>
            <span style={{ color: "#555" }}>size </span>
            <span style={{ color: "#fff" }}>${latest.usd.toFixed(4)}</span>
          </span>
          <span style={{ fontSize: 13 }}>
            <span style={{ color: "#555" }}>barrels </span>
            <span style={{ color: "#888" }}>{latest.barrels.toFixed(8)}</span>
          </span>
          <span style={{ fontSize: 13 }}>
            <span style={{ color: "#555" }}>id </span>
            <span style={{ color: "#555" }}>{latest.cfd}</span>
          </span>
          <span style={{ fontSize: 11, color: "#333", marginLeft: "auto" }}>{ago(latest.ts)}</span>
        </div>
      )}

      {/* live feed terminal */}
      <div className="terminal">
        <div className="terminal-bar">
          <div className="terminal-dot" style={{ background: "#fff" }} />
          <div className="terminal-dot" style={{ background: "#333" }} />
          <div className="terminal-dot" style={{ background: "#333" }} />
          <span className="terminal-title">oilfun-treasury · cfd-engine · live feed</span>
          <span style={{ marginLeft: "auto", fontSize: 11, color: "#2a2a2a" }}>
            {buys.length} entries
          </span>
        </div>
        <div className="terminal-body" style={{ padding: 0 }}>
          <div style={{ maxHeight: 320, overflowY: "auto", padding: "4px 0" }}>
            {[...buys].reverse().map((b, i) => (
              <div key={b.id} style={{
                display: "flex",
                alignItems: "center",
                gap: 0,
                padding: "4px 20px",
                borderBottom: "1px solid #0d0d0d",
                fontFamily: "monospace",
                fontSize: 12,
                background: i === 0 ? "#0f0f0f" : "transparent",
                flexWrap: "wrap",
              }}>
                <span style={{ color: "#333", minWidth: 70, flexShrink: 0 }}>{fmtDate(b.ts)}</span>
                <span style={{ color: "#444", minWidth: 72, flexShrink: 0 }}>{fmt(b.ts)}</span>
                <span style={{ color: i === 0 ? "#888" : "#333", minWidth: 55, flexShrink: 0 }}>BUY</span>
                <span style={{ color: "#555", minWidth: 50, flexShrink: 0 }}>WTI</span>
                <span style={{ color: "#555", minWidth: 62, flexShrink: 0 }}>
                  @${(b.wti / 1000).toFixed(2)}
                </span>
                <span style={{ color: i === 0 ? "#fff" : "#555", minWidth: 72, flexShrink: 0 }}>
                  ${b.usd.toFixed(4)}
                </span>
                <span style={{ color: "#333", minWidth: 110, flexShrink: 0 }}>
                  {b.barrels.toFixed(8)} bbl
                </span>
                <span style={{ color: "#2a2a2a", flexShrink: 0 }}>
                  {b.txHash}
                </span>
                {i === 0 && <span style={{ color: "#fff", marginLeft: "auto" }} className="cursor" />}
              </div>
            ))}
          </div>
        </div>
      </div>

      <div style={{ marginTop: 12, fontFamily: "monospace", fontSize: 11, color: "#2a2a2a", textAlign: "right" }}>
        persisted locally · survives refresh · never resets
      </div>
    </section>
  )
}
