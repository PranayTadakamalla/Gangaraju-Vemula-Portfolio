"use client"

import { useEffect, useRef } from "react"

export default function LoadingAnimation() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    canvas.width = window.innerWidth
    canvas.height = window.innerHeight

    let animationId: number
    let progress = 0

    const animate = () => {
      progress += 0.016
      if (progress > 1) progress = 1

      ctx.fillStyle = "#0a0e27"
      ctx.fillRect(0, 0, canvas.width, canvas.height)

      drawBuilding(ctx, canvas.width / 2, canvas.height / 2, progress)

      if (progress < 1) {
        animationId = requestAnimationFrame(animate)
      }
    }

    const drawBuilding = (ctx: CanvasRenderingContext2D, x: number, y: number, progress: number) => {
      const scale = 50 + progress * 100
      const alpha = Math.min(1, progress * 2)

      // Building base
      ctx.fillStyle = `rgba(139, 90, 43, ${alpha})`
      ctx.fillRect(x - scale / 2, y - scale, scale, scale * 1.5)

      // Windows
      ctx.fillStyle = `rgba(255, 200, 100, ${alpha})`
      for (let row = 0; row < 4; row++) {
        for (let col = 0; col < 3; col++) {
          const wx = x - scale / 2 + 15 + col * 15
          const wy = y - scale + 15 + row * 15
          ctx.fillRect(wx, wy, 8, 8)
        }
      }

      // Door
      ctx.fillStyle = `rgba(101, 67, 33, ${alpha})`
      ctx.fillRect(x - 12, y - 5, 24, 30)

      // Loading text
      ctx.fillStyle = `rgba(200, 200, 200, ${alpha})`
      ctx.font = "20px Arial"
      ctx.textAlign = "center"
      ctx.fillText(`Loading... ${Math.round(progress * 100)}%`, x, y + 80)
    }

    animate()

    const handleResize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }

    window.addEventListener("resize", handleResize)
    return () => window.removeEventListener("resize", handleResize)
  }, [])

  return (
    <div className="fixed inset-0 bg-[#0a0e27] flex items-center justify-center">
      <canvas ref={canvasRef} className="absolute inset-0" />
    </div>
  )
}
