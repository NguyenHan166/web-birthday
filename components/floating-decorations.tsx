"use client"

import { useEffect, useState } from "react"

export default function FloatingDecorations() {
  const [confetti, setConfetti] = useState<Array<{ id: number; left: string; delay: number; duration: number }>>([])

  useEffect(() => {
    // Generate confetti particles
    const particles = Array.from({ length: 20 }).map((_, i) => ({
      id: i,
      left: Math.random() * 100 + "%",
      delay: Math.random() * 0.5,
      duration: 3 + Math.random() * 2,
    }))
    setConfetti(particles)
  }, [])

  return (
    <>
      {/* Floating balloons */}
      <div className="fixed inset-0 pointer-events-none">
        {/* Left balloon */}
        <div
          className="absolute bottom-0 left-10 text-6xl opacity-40 animate-float-left"
          style={{ animationDelay: "0s" }}
        >
          🎈
        </div>

        {/* Right balloon */}
        <div
          className="absolute bottom-0 right-10 text-6xl opacity-40 animate-float-up"
          style={{ animationDelay: "1s" }}
        >
          🎈
        </div>

        {/* Stars */}
        <div className="absolute top-20 left-1/4 text-4xl opacity-30 animate-pulse" style={{ animationDelay: "0s" }}>
          ⭐
        </div>
        <div className="absolute top-32 right-1/4 text-5xl opacity-25 animate-pulse" style={{ animationDelay: "1s" }}>
          ✨
        </div>

        {/* Confetti particles */}
        {confetti.map((particle) => (
          <div
            key={particle.id}
            className="absolute text-lg animate-confetti"
            style={{
              left: particle.left,
              top: "-20px",
              animationDelay: `${particle.delay}s`,
              animationDuration: `${particle.duration}s`,
            }}
          >
            {["🎉", "🎊", "🎁", "🎂", "✨", "⭐"][particle.id % 6]}
          </div>
        ))}
      </div>
    </>
  )
}
