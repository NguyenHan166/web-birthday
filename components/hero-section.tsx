"use client"

import { useEffect, useState } from "react"
import { ChevronDown } from "lucide-react"

interface HeroSectionProps {
  name: string
  age: number
  onOpenWishes: () => void
}

export default function HeroSection({ name, age, onOpenWishes }: HeroSectionProps) {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    setIsVisible(true)
  }, [])

  return (
    <section className="min-h-screen flex flex-col items-center justify-center px-4 py-12 relative overflow-hidden">
      {/* Animated heading */}
      <div
        className={`text-center mb-8 transition-all duration-1000 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
      >
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-500 via-pink-500 to-red-400 mb-4 text-balance">
          Happy Birthday 🎉
        </h1>
        <p className="text-lg sm:text-xl text-gray-600 mb-8 text-balance">Một ngày đặc biệt cho một người đặc biệt</p>
      </div>

      {/* Birthday card */}
      <div
        className={`w-full max-w-md lg:max-w-lg transition-all duration-1000 delay-300 ${isVisible ? "opacity-100 scale-100" : "opacity-0 scale-95"}`}
      >
        <div className="bg-white rounded-3xl shadow-2xl p-8 lg:p-12 space-y-6 border border-purple-100 relative overflow-hidden">
          {/* Decorative gradient background */}
          <div className="absolute inset-0 bg-gradient-to-br from-purple-100/30 via-pink-100/20 to-transparent pointer-events-none" />

          <div className="relative z-10 space-y-6">
            {/* Avatar placeholder */}
            <div className="flex justify-center">
              <div className="w-24 h-24 rounded-full bg-gradient-to-br from-purple-400 to-pink-400 flex items-center justify-center text-4xl shadow-lg">
                🎂
              </div>
            </div>

            {/* Name and age */}
            <div className="text-center space-y-2">
              <h2 className="text-3xl lg:text-4xl font-bold text-gray-800 text-balance">Gửi: {name}</h2>
              <p className="text-lg text-purple-600 font-semibold">Bước sang tuổi {age}</p>
            </div>

            {/* Subtitle message */}
            <p className="text-center text-gray-600 text-base lg:text-lg leading-relaxed">
              Mong ngày của cậu được lấp đầy bởi niềm vui, tiếng cười và những khoảnh khắc tuyệt vời bên những người mà
              cậu yêu thương.
            </p>

            {/* CTA Button */}
            <button
              onClick={onOpenWishes}
              className="w-full mt-8 bg-gradient-to-r from-purple-500 to-pink-500 text-white font-semibold py-3 px-6 rounded-full hover:shadow-lg hover:scale-105 transition-all duration-300 flex items-center justify-center gap-2 group"
            >
              Mở Lời Chúc Của Tôi
              <ChevronDown className="w-5 h-5 group-hover:translate-y-1 transition-transform" />
            </button>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div
        className={`mt-12 flex justify-center transition-all duration-1000 delay-500 ${isVisible ? "opacity-100" : "opacity-0"}`}
      >
        <div className="animate-bounce text-gray-400">
          <ChevronDown className="w-6 h-6" />
        </div>
      </div>
    </section>
  )
}
