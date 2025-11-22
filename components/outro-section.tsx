"use client"

import { useEffect, useState } from "react"
import { ChevronUp } from "lucide-react"

interface OutroSectionProps {
  name: string
  onBackToTop: () => void
}

export default function OutroSection({ name, onBackToTop }: OutroSectionProps) {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    setIsVisible(true)
  }, [])

  const handleBackToTop = () => {
    setIsVisible(false)
    setTimeout(() => {
      window.scrollTo({ top: 0, behavior: "smooth" })
      onBackToTop()
    }, 500)
  }

  return (
    <section className="min-h-screen flex flex-col items-center justify-center px-4 py-12 relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-20 left-10 w-32 h-32 bg-purple-200 rounded-full opacity-20 blur-3xl animate-float-left" />
      <div className="absolute bottom-20 right-10 w-40 h-40 bg-pink-200 rounded-full opacity-20 blur-3xl animate-float-up" />

      <div
        className={`text-center space-y-8 max-w-2xl transition-all duration-1000 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
      >
        <div className="space-y-4">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-800 text-balance">
            Cảm Ơn Vì Đã Có Cậu Trong Đời Tôi ✨
          </h2>
          <p className="text-lg text-gray-600 leading-relaxed text-balance">
            Cậu mang lại rất nhiều niềm vui và ánh sáng cho mọi người xung quanh. Sự tốt bụng, sức mạnh và tinh thần
            tươi đẹp của cậu làm cho thế giới trở nên tốt đẹp hơn. Hãy cùng tôi để ăn mừng cậu không chỉ hôm nay mà hàng
            ngày.
          </p>
        </div>

        {/* Closing message */}
        <div className="bg-gradient-to-r from-purple-100 to-pink-100 rounded-2xl p-6 lg:p-8 border border-purple-200">
          <p className="text-xl lg:text-2xl font-semibold text-purple-900 mb-4">
            Chúc cậu một năm thật nhiều hạnh phúc, thành công và những khoảnh khắc tuyệt vời! 🎊
          </p>
          <div className="text-gray-700">
            <p className="font-semibold mb-1">Gửi với tình cảm,</p>
            <p className="text-lg">{name}</p>
          </div>
        </div>

        {/* Back to top button */}
        <button
          onClick={handleBackToTop}
          className="mt-8 inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white font-semibold rounded-full hover:shadow-lg hover:scale-105 transition-all duration-300 group"
        >
          <ChevronUp className="w-5 h-5 group-hover:-translate-y-1 transition-transform" />
          Quay Lại
        </button>
      </div>
    </section>
  )
}
