"use client";

import { useState, useEffect } from "react";
import {
    ChevronLeft,
    ChevronRight,
    Heart,
    Briefcase,
    Sparkles,
    Users,
} from "lucide-react";

interface WishesSectionProps {
    onClose: () => void;
}

const wishes = [
    {
        id: 1,
        title: "Về gia đình",
        icon: Users,
        emoji: "❤️",
        color: "from-pink-400 to-red-400",
        textColor: "text-pink-600",
        bgColor: "bg-pink-50",
        content:
            "Chúc cậu tuổi mới luôn được bao bọc trong tình yêu thương của gia đình. Mong mọi điều bình an, ấm áp và hạnh phúc sẽ luôn theo cậu, để mỗi ngày trôi qua đều là một ngày đáng nhớ bên những người thân yêu nhất.",
    },
    {
        id: 2,
        title: "Về sự nghiệp",
        icon: Briefcase,
        emoji: "🎯",
        color: "from-blue-400 to-purple-400",
        textColor: "text-blue-600",
        bgColor: "bg-blue-50",
        content:
            "Chúc cậu bước sang tuổi mới với thật nhiều cơ hội tốt đẹp trong công việc. Mong những cố gắng của cậu sẽ được ghi nhận xứng đáng, sự nghiệp tiến xa hơn và mỗi ngày đều là một bước tiến vững chắc trên con đường cậu chọn.",
    },
    {
        id: 3,
        title: "Về tình yêu",
        icon: Heart,
        emoji: "💕",
        color: "from-rose-400 to-pink-400",
        textColor: "text-rose-600",
        bgColor: "bg-rose-50",
        content:
            "Chúc cậu sớm gặp được người thật lòng trân trọng và yêu thương cậu, hoặc nếu đã có rồi thì hai bạn sẽ ngày càng thấu hiểu, gắn bó và hạnh phúc hơn. Tuổi mới dịu dàng, nhiều yêu thương và ấm áp!",
    },
    {
        id: 4,
        title: "Về tâm trạng & cuộc sống",
        icon: Sparkles,
        emoji: "🌈",
        color: "from-yellow-400 to-orange-400",
        textColor: "text-yellow-600",
        bgColor: "bg-yellow-50",
        content:
            "Chúc cậu luôn giữ được nụ cười rạng rỡ, tinh thần lạc quan và trái tim nhẹ nhàng trong mọi chuyện. Mong tuổi mới mang đến cho cậu nhiều niềm vui, bình yên và những khoảnh khắc đẹp khiến cậu thấy yêu đời hơn mỗi ngày.",
    },
];

export default function WishesSection({ onClose }: WishesSectionProps) {
    const [currentStep, setCurrentStep] = useState(0);
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        setIsVisible(true);
    }, []);

    const currentWish = wishes[currentStep];
    const IconComponent = currentWish.icon;

    const handleNext = () => {
        setIsVisible(false);
        setTimeout(() => {
            setCurrentStep((prev) => (prev + 1) % wishes.length);
            setIsVisible(true);
        }, 300);
    };

    const handlePrev = () => {
        setIsVisible(false);
        setTimeout(() => {
            setCurrentStep(
                (prev) => (prev - 1 + wishes.length) % wishes.length
            );
            setIsVisible(true);
        }, 300);
    };

    return (
        <section className="min-h-screen flex flex-col items-center justify-center px-4 py-12 relative">
            {/* Step indicators */}
            <div className="mb-8 flex gap-2 flex-wrap justify-center max-w-md">
                {wishes.map((_, index) => (
                    <button
                        key={index}
                        onClick={() => {
                            setIsVisible(false);
                            setTimeout(() => {
                                setCurrentStep(index);
                                setIsVisible(true);
                            }, 300);
                        }}
                        className={`w-3 h-3 rounded-full transition-all duration-300 ${
                            index === currentStep
                                ? `bg-gradient-to-r ${currentWish.color} scale-125`
                                : "bg-gray-300 hover:bg-gray-400"
                        }`}
                    />
                ))}
            </div>

            {/* Wishes card */}
            <div
                className={`w-full max-w-2xl transition-all duration-300 ${
                    isVisible ? "opacity-100 scale-100" : "opacity-0 scale-95"
                }`}
            >
                <div
                    className={`${currentWish.bgColor} rounded-3xl shadow-xl p-8 lg:p-12 border border-gray-200 relative overflow-hidden`}
                >
                    {/* Decorative gradient */}
                    <div
                        className={`absolute top-0 right-0 w-40 h-40 bg-gradient-to-br ${currentWish.color} opacity-10 rounded-full blur-3xl -mr-20 -mt-20`}
                    />

                    <div className="relative z-10 space-y-6">
                        {/* Icon and title */}
                        <div className="flex items-center gap-4">
                            <div
                                className={`w-16 h-16 rounded-full bg-gradient-to-br ${currentWish.color} flex items-center justify-center text-3xl shadow-lg`}
                            >
                                {currentWish.emoji}
                            </div>
                            <div>
                                <h2
                                    className={`text-2xl lg:text-3xl font-bold ${currentWish.textColor}`}
                                >
                                    {currentWish.title}
                                </h2>
                                <p className="text-sm text-gray-500">
                                    Lời chúc thứ {currentStep + 1}
                                </p>
                            </div>
                        </div>

                        {/* Wish content */}
                        <p className="text-gray-700 text-base lg:text-lg leading-relaxed text-balance">
                            {currentWish.content}
                        </p>

                        {/* Navigation buttons */}
                        <div className="flex gap-3 mt-8 pt-6 border-t border-gray-200">
                            <button
                                onClick={handlePrev}
                                disabled={currentStep === 0}
                                className="flex items-center gap-2 px-4 py-2 rounded-lg bg-white hover:bg-gray-50 text-gray-600 disabled:opacity-50 disabled:cursor-not-allowed transition-all hover:shadow-md"
                            >
                                <ChevronLeft className="w-5 h-5" />
                                <span className="hidden sm:inline">Trước</span>
                            </button>

                            <button
                                onClick={handleNext}
                                disabled={currentStep === wishes.length - 1}
                                className="flex items-center gap-2 px-4 py-2 rounded-lg bg-white hover:bg-gray-50 text-gray-600 disabled:opacity-50 disabled:cursor-not-allowed transition-all hover:shadow-md ml-auto"
                            >
                                <span className="hidden sm:inline">Tiếp</span>
                                <ChevronRight className="w-5 h-5" />
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            {/* Progress bar */}
            <div className="mt-8 w-full max-w-2xl h-1 bg-gray-200 rounded-full overflow-hidden">
                <div
                    className={`h-full bg-gradient-to-r ${currentWish.color} transition-all duration-500`}
                    style={{
                        width: `${((currentStep + 1) / wishes.length) * 100}%`,
                    }}
                />
            </div>
        </section>
    );
}
