import { useEffect, useRef } from "react"

export function AlfredMask() {
  const imgRef = useRef<HTMLImageElement>(null)

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      const el = imgRef.current
      if (!el) return
      const { innerWidth: w, innerHeight: h } = window
      const x = (e.clientX / w - 0.5) * 14
      const y = (e.clientY / h - 0.5) * 14
      el.style.transform = `translateY(var(--float-y, 0px)) rotateY(${x}deg) rotateX(${-y}deg)`
    }
    window.addEventListener("mousemove", onMove)
    return () => window.removeEventListener("mousemove", onMove)
  }, [])

  return (
    <div className="w-full h-full flex items-center justify-center" style={{ perspective: 900 }}>
      <img
        ref={imgRef}
        src="/butler-mask.svg"
        alt="Alfred Butler Mask"
        style={{
          width: "min(420px, 90%)",
          height: "auto",
          filter: [
            "drop-shadow(0 0 18px rgba(0,229,255,1))",
            "drop-shadow(0 0 50px rgba(0,229,255,0.6))",
            "drop-shadow(0 0 100px rgba(0,229,255,0.25))",
            "brightness(1.1)",
          ].join(" "),
          animation: "maskFloat 5s ease-in-out infinite alternate",
          transformStyle: "preserve-3d",
          transition: "transform 0.12s ease-out",
        }}
      />
      <style>{`
        @keyframes maskFloat {
          from { transform: translateY(0px); }
          to   { transform: translateY(-18px); }
        }
      `}</style>
    </div>
  )
}
