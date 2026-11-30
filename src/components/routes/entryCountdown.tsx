"use client"

import { useEffect, useState } from "react"

import styles from "./entryCountdown.module.css"

const RELEASE_DATE = new Date("2026-12-02T13:00:00-03:00").getTime()
const FLIP_DURATION_MS = 650
const UNITS = [
  { label: "Días", duration: 24 * 60 * 60 * 1000 },
  { label: "Horas", duration: 60 * 60 * 1000 },
  { label: "Minutos", duration: 60 * 1000 },
  { label: "Segundos", duration: 1000 },
] as const

type CountdownValues = Record<(typeof UNITS)[number]["label"], number>

interface FlipState {
  digit: string
  previousDigit: string
  isFlipping: boolean
}

function getCountdownValues(milliseconds: number): CountdownValues {
  let remaining = milliseconds
  const values: CountdownValues = { Días: 0, Horas: 0, Minutos: 0, Segundos: 0 }

  for (const unit of UNITS) {
    values[unit.label] = Math.floor(remaining / unit.duration)
    remaining %= unit.duration
  }

  return values
}

function FlipDigit({ digit }: { digit: string }) {
  const [flip, setFlip] = useState<FlipState>({
    digit,
    previousDigit: digit,
    isFlipping: false,
  })

  if (flip.digit !== digit) {
    setFlip({ digit, previousDigit: flip.digit, isFlipping: true })
  }

  useEffect(() => {
    if (!flip.isFlipping) return

    const timeoutId = window.setTimeout(() => {
      setFlip((current) => ({ ...current, previousDigit: current.digit, isFlipping: false }))
    }, FLIP_DURATION_MS)

    return () => window.clearTimeout(timeoutId)
  }, [flip.digit, flip.isFlipping])

  return (
    <span aria-hidden="true" className={styles.tile}>
      <span className={`${styles.half} ${styles.upper}`}>
        <span className={styles.digit}>{flip.digit}</span>
      </span>
      <span className={`${styles.half} ${styles.lower}`}>
        <span className={styles.digit}>{flip.digit}</span>
      </span>
      {flip.isFlipping ? (
        <span className={`${styles.flap} ${styles.flipping}`}>
          <span className={`${styles.flapFace} ${styles.flapFront}`}>
            <span className={styles.digit}>{flip.previousDigit}</span>
          </span>
          <span className={`${styles.flapFace} ${styles.flapBack}`}>
            <span className={styles.digit}>{flip.digit}</span>
          </span>
        </span>
      ) : null}
    </span>
  )
}

export default function EntryCountdown() {
  const [values, setValues] = useState<CountdownValues | null>(null)
  const [isOpen, setIsOpen] = useState(false)

  useEffect(() => {
    const updateCountdown = () => {
      const remaining = RELEASE_DATE - Date.now()

      if (remaining <= 0) {
        setIsOpen(true)
        window.clearInterval(intervalId)
        return
      }

      setValues(getCountdownValues(remaining))
    }

    const intervalId = window.setInterval(updateCountdown, 1000)
    updateCountdown()

    return () => {
      window.clearInterval(intervalId)
    }
  }, [])

  return (
    <section className="mt-10 rounded-3xl border border-[#03f5ff]/25 bg-gradient-to-br from-white/10 via-white/5 to-[#0090ff]/10 p-6 shadow-[0_0_50px_rgba(3,245,255,0.08)] sm:mt-12 sm:p-10">
      <p className="text-center text-sm font-bold uppercase tracking-[0.18em] text-white sm:text-base">
        {isOpen ? "¡Llegó el momento!" : "Muy pronto"}
      </p>

      {isOpen ? (
        <p className="mx-auto mt-5 max-w-xl text-center text-base leading-relaxed text-gray-200 sm:text-lg">
          La cuenta regresiva terminó. Próximamente vas a encontrar acá el acceso a las entradas.
        </p>
      ) : (
        <>
          <div
            aria-label="Cuenta regresiva para el miércoles 2 de diciembre a las 13:00"
            className="mt-7 grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4"
            role="timer"
          >
            {UNITS.map(({ label }) => (
              <div key={label} className="text-center">
                <span className={`flex aspect-square items-center justify-center ${styles.counterCard}`}>
                  {String(values?.[label] ?? 0)
                    .padStart(2, "0")
                    .split("")
                    .map((digit, index) => (
                      <FlipDigit key={`${label}-${index}`} digit={digit} />
                    ))}
                </span>
                <span className="mt-3 block text-xs font-semibold uppercase tracking-[0.15em] text-[#9fd8ff] sm:text-sm">
                  {label}
                </span>
              </div>
            ))}
          </div>

          <p className="mt-8 text-center text-sm text-gray-300">
            Apertura: miércoles 2 de diciembre, 13:00 hs (Argentina)
          </p>
        </>
      )}
    </section>
  )
}
