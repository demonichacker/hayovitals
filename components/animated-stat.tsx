"use client"

import { useEffect, useState, memo } from "react"

interface AnimatedStatProps {
  value: string
  label: string
  duration?: number
}

export const AnimatedStat = memo(function AnimatedStat({ value, label, duration = 2000 }: AnimatedStatProps) {
  const [displayValue, setDisplayValue] = useState("0")

  useEffect(() => {
    // Special case for 24/7 - animate from 0 to 24, then show 24/7
    if (value === "24/7") {
      let start = 0
      const targetValue = 24
      const increment = targetValue / (duration / 16)

      const timer = setInterval(() => {
        start += increment
        if (start >= targetValue) {
          setDisplayValue("24/7")
          clearInterval(timer)
        } else {
          setDisplayValue(Math.floor(start).toString())
        }
      }, 16)

      return () => clearInterval(timer)
    }

    // Check if value is a number (with optional K+ or %)
    const numericMatch = value.match(/^(\d+(?:\.\d+)?)(K\+|%|\+)?$/)
    if (!numericMatch) {
      // Not a number, just set it directly
      setDisplayValue(value)
      return
    }

    const [, numStr, suffix] = numericMatch
    const targetNum = parseFloat(numStr)
    let multiplier = 1

    if (suffix === "K+") {
      multiplier = 1000
    }

    const targetValue = targetNum * multiplier
    let start = 0
    const increment = targetValue / (duration / 16)

    const timer = setInterval(() => {
      start += increment
      if (start >= targetValue) {
        setDisplayValue(value)
        clearInterval(timer)
      } else {
        const currentNum = Math.floor(start)
        let formattedValue = currentNum.toString()

        if (suffix === "K+") {
          if (currentNum >= 1000) {
            formattedValue = `${Math.floor(currentNum / 1000)}K+`
          } else {
            formattedValue = `${currentNum}+`
          }
        } else if (suffix === "%") {
          const decimalPlaces = numStr.includes('.') ? numStr.split('.')[1].length : 0
          formattedValue = `${(start / multiplier).toFixed(decimalPlaces)}%`
        } else if (suffix === "+") {
          formattedValue = `${currentNum}+`
        }

        setDisplayValue(formattedValue)
      }
    }, 16)

    return () => clearInterval(timer)
  }, [value, duration])

  return (
    <div className="text-center">
      <div className="text-4xl font-bold text-primary md:text-5xl">{displayValue}</div>
      <div className="mt-2 text-sm text-muted-foreground">{label}</div>
    </div>
  )
})