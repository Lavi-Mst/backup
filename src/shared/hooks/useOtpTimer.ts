// hooks/useOtpTimer.ts
import { useEffect, useState, useCallback } from 'react'

export const useOtpTimer = (initialTime = 60) => {
  const [timer, setTimer] = useState(initialTime)

  const start = useCallback(() => {
    setTimer(initialTime)
  }, [initialTime])

  useEffect(() => {
    if (timer <= 0) return

    const interval = setInterval(() => {
      setTimer((prev) => {
        if (prev <= 1) {
          clearInterval(interval)
          return 0
        }
        return prev - 1
      })
    }, 1000)

    return () => clearInterval(interval)
  }, [timer])

  return {
    timer,
    isExpired: timer === 0,
    isRunning: timer > 0,
    start,
  }
}
