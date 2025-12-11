"use client"

import { useEffect, useState } from "react"

const messages = [
  "🏗️ Architecting your experience...",
  "🔨 Constructing the foundation...",
  "📐 Designing with precision...",
  "🏢 Building brilliance...",
  "✨ Finalizing the masterpiece...",
]

export default function ConstructionLoading() {
  const [messageIndex, setMessageIndex] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setMessageIndex((prev) => (prev + 1) % messages.length)
    }, 600)

    return () => clearInterval(interval)
  }, [])

  return (
    <div className="fixed inset-0 bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 flex items-center justify-center z-50">
      <div className="text-center space-y-8">
        {/* Animated construction site crane */}
        <div className="flex justify-center">
          <div className="w-32 h-32 relative">
            {/* Base */}
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-16 h-2 bg-gradient-to-r from-orange-500 to-amber-500 rounded-full" />

            {/* Pole */}
            <div className="absolute bottom-2 left-1/2 -translate-x-1/2 w-1 h-20 bg-gradient-to-t from-orange-400 to-orange-300" />

            {/* Crane arm */}
            <div
              className="absolute bottom-20 left-1/2 -translate-x-1/2 w-24 h-1 bg-gradient-to-r from-orange-400 to-transparent origin-left"
              style={{
                animation: "swing 3s ease-in-out infinite",
              }}
            />

            {/* Hook */}
            <div
              className="absolute top-4 left-1/4 w-2 h-8 bg-gradient-to-b from-amber-300 to-amber-500 rounded"
              style={{
                animation: "rise 2s ease-in-out infinite",
              }}
            />

            {/* Bricks being lifted */}
            <div
              className="absolute top-0 left-1/4 w-6 h-4 bg-gradient-to-b from-red-400 to-red-600 rounded opacity-80"
              style={{
                animation: "lift 2s ease-in-out infinite",
              }}
            />
          </div>
        </div>

        {/* Loading text with fade animation */}
        <div className="space-y-4">
          <h2 className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-amber-300">
            {messages[messageIndex]}
          </h2>

          {/* Progress indicator - animated dots */}
          <div className="flex justify-center gap-3">
            <span className="inline-block w-2 h-2 bg-orange-400 rounded-full animate-pulse" />
            <span
              className="inline-block w-2 h-2 bg-orange-400 rounded-full"
              style={{ animation: "pulse 1s ease-in-out 0.2s infinite" }}
            />
            <span
              className="inline-block w-2 h-2 bg-orange-400 rounded-full"
              style={{ animation: "pulse 1s ease-in-out 0.4s infinite" }}
            />
          </div>

          <p className="text-sm text-slate-400 tracking-widest uppercase">Under Construction</p>
        </div>
      </div>

      <style jsx>{`
        @keyframes swing {
          0%,
          100% {
            transform: rotateZ(-15deg);
          }
          50% {
            transform: rotateZ(15deg);
          }
        }

        @keyframes rise {
          0%,
          100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-20px);
          }
        }

        @keyframes lift {
          0%,
          100% {
            transform: translateY(40px) scale(1);
            opacity: 0.8;
          }
          50% {
            transform: translateY(-20px) scale(1.1);
            opacity: 1;
          }
        }
      `}</style>
    </div>
  )
}
