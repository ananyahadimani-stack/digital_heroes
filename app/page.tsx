'use client'

import { useState } from 'react'

interface Result {
  riskAmount: number
  riskPerUnit: number
  positionSize: number
  capitalRequired: number
}

export default function Home() {
  const [accountSize, setAccountSize] = useState('')
  const [riskPercent, setRiskPercent] = useState('')
  const [entryPrice, setEntryPrice] = useState('')
  const [stopLoss, setStopLoss] = useState('')
  const [result, setResult] = useState<Result | null>(null)
  const [error, setError] = useState('')

  const calculate = () => {
    setError('')
    const acc = parseFloat(accountSize)
    const risk = parseFloat(riskPercent)
    const entry = parseFloat(entryPrice)
    const stop = parseFloat(stopLoss)

    if (!acc || !risk || !entry || !stop) {
      setError('Please fill in all fields.')
      return
    }
    if (risk <= 0 || risk > 100) {
      setError('Risk % must be between 0 and 100.')
      return
    }
    if (entry <= 0 || stop <= 0) {
      setError('Prices must be positive numbers.')
      return
    }
    if (entry === stop) {
      setError('Entry price and stop loss cannot be the same.')
      return
    }

    const riskAmount = acc * (risk / 100)
    const riskPerUnit = Math.abs(entry - stop)
    const positionSize = riskAmount / riskPerUnit
    const capitalRequired = positionSize * entry

    setResult({ riskAmount, riskPerUnit, positionSize, capitalRequired })
  }

  const reset = () => {
    setAccountSize('')
    setRiskPercent('')
    setEntryPrice('')
    setStopLoss('')
    setResult(null)
    setError('')
  }

  const fmt = (n: number) =>
    n >= 1000
      ? n.toLocaleString('en-IN', { maximumFractionDigits: 2 })
      : n.toFixed(4)

  return (
    <div className="min-h-screen bg-[#0f172a] text-white flex flex-col">
      {/* Header */}
<header className="border-b border-slate-700 px-6 py-4 flex items-center justify-between">
  <div>
    <span className="text-emerald-400 font-bold text-xl tracking-tight">
      PositionCalc
    </span>
    <span className="ml-2 text-slate-400 text-sm">
      Position Size Calculator
    </span>
  </div>

  <a
    href="https://digitalheroesco.com"
    target="_blank"
    rel="noopener noreferrer"
    className="text-xs bg-emerald-500 hover:bg-emerald-400 text-black font-bold px-4 py-2 rounded-full transition-colors"
  >
    Digital Heroes Assignment
  </a>
</header>
     

      {/* Main */}
      <main className="flex-1 flex flex-col items-center justify-center px-4 py-12">
        <div className="w-full max-w-lg">
          <div className="text-center mb-10">
            <h1 className="text-4xl font-extrabold tracking-tight mb-3">
              Position Size <span className="text-emerald-400">Calculator</span>
            </h1>
            <p className="text-slate-400 text-base">
              Calculate risk amount, position size and capital required before entering a trade.
            </p>
          </div>

          {/* Card */}
          <div className="bg-slate-800 rounded-2xl p-6 shadow-xl border border-slate-700">
            <div className="grid grid-cols-1 gap-4">
              <InputField
                label="Account Size (₹)"
                placeholder="e.g. 100000"
                value={accountSize}
                onChange={setAccountSize}
              />
              <InputField
                label="Risk % per Trade"
                placeholder="e.g. 2"
                value={riskPercent}
                onChange={setRiskPercent}
              />
              <div className="grid grid-cols-2 gap-4">
                <InputField
                  label="Entry Price (₹)"
                  placeholder="e.g. 500"
                  value={entryPrice}
                  onChange={setEntryPrice}
                />
                <InputField
                  label="Stop Loss Price (₹)"
                  placeholder="e.g. 480"
                  value={stopLoss}
                  onChange={setStopLoss}
                />
              </div>
            </div>

            {error && (
              <p className="mt-4 text-red-400 text-sm bg-red-400/10 rounded-lg px-4 py-2">
                ⚠️ {error}
              </p>
            )}

            <div className="flex gap-3 mt-6">
              <button
                onClick={calculate}
                className="flex-1 bg-emerald-500 hover:bg-emerald-400 text-black font-bold py-3 rounded-xl transition-colors text-sm"
              >
                Calculate
              </button>
              <button
                onClick={reset}
                className="px-5 bg-slate-700 hover:bg-slate-600 text-white font-medium py-3 rounded-xl transition-colors text-sm"
              >
                Reset
              </button>
            </div>
          </div>

          {/* Results */}
          {result && (
            <div className="mt-6 bg-slate-800 rounded-2xl p-6 border border-emerald-500/30 shadow-xl">
              <h2 className="text-sm font-semibold text-emerald-400 uppercase tracking-widest mb-4">
                Results
              </h2>
              <div className="grid grid-cols-2 gap-4">
                <ResultCard
                  label="Risk Amount"
                  value={`₹${fmt(result.riskAmount)}`}
                  sub="Capital at risk"
                />
                <ResultCard
                  label="Risk Per Unit"
                  value={`₹${fmt(result.riskPerUnit)}`}
                  sub="|Entry − Stop Loss|"
                />
                <ResultCard
                  label="Position Size"
                  value={`${fmt(result.positionSize)} units`}
                  sub="Shares / lots to buy"
                  highlight
                />
                <ResultCard
                  label="Capital Required"
                  value={`₹${fmt(result.capitalRequired)}`}
                  sub="Total capital needed"
                />
              </div>

              <div className="mt-4 p-3 bg-slate-700/50 rounded-xl text-xs text-slate-400 space-y-1">
                <p>📐 Risk Amount = Account Size × Risk %</p>
                <p>📐 Risk Per Unit = |Entry − Stop Loss|</p>
                <p>📐 Position Size = Risk Amount ÷ Risk Per Unit</p>
                <p>📐 Capital Required = Position Size × Entry Price</p>
              </div>
            </div>
          )}
        </div>
      </main>

      {/* Footer */}
<footer className="border-t border-slate-700 px-6 py-5 text-center text-slate-500 text-sm space-y-2">

  <p>
    Built by
    <span className="text-white font-medium">
      {" "}Ananya Hadimani
    </span>
  </p>

  <div className="flex justify-center gap-4">

    <a
      href="https://github.com/ananyahadimani-stack"
      target="_blank"
      rel="noopener noreferrer"
      className="text-emerald-400 hover:underline"
    >
      GitHub
    </a>

    <a
      href="https://linkedin.com/in/ananya-hadimani-4120031bb"
      target="_blank"
      rel="noopener noreferrer"
      className="text-emerald-400 hover:underline"
    >
      LinkedIn
    </a>

  </div>

  <p className="text-xs">
    Built using Next.js, TypeScript and Tailwind CSS
  </p>

</footer>
     
   
    </div>
  )
}

function InputField({
  label,
  placeholder,
  value,
  onChange,
}: {
  label: string
  placeholder: string
  value: string
  onChange: (v: string) => void
}) {
  return (
    <div>
      <label className="block text-xs font-medium text-slate-400 mb-1.5">
        {label}
      </label>
      <input
        type="number"
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full bg-slate-900 border border-slate-600 focus:border-emerald-500 rounded-xl px-4 py-2.5 text-white text-sm outline-none transition-colors placeholder:text-slate-600"
      />
    </div>
  )
}

function ResultCard({
  label,
  value,
  sub,
  highlight,
}: {
  label: string
  value: string
  sub: string
  highlight?: boolean
}) {
  return (
    <div
      className={`rounded-xl p-4 ${
        highlight
          ? 'bg-emerald-500/15 border border-emerald-500/40'
          : 'bg-slate-700/50'
      }`}
    >
      <p className="text-xs text-slate-400 mb-1">{label}</p>
      <p
        className={`text-lg font-bold ${
          highlight ? 'text-emerald-400' : 'text-white'
        }`}
      >
        {value}
      </p>
      <p className="text-xs text-slate-500 mt-0.5">{sub}</p>
    </div>
  )
}
