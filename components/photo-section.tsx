"use client";

import { useEffect, useState } from "react";
import { Camera, Heart, Sparkles } from "lucide-react";
import Image from "next/image";

interface PhotoSectionProps {
    name: string;
    photoUrl?: string;
}

export default function PhotoSection({ name, photoUrl }: PhotoSectionProps) {
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        setIsVisible(true);
    }, []);

    return (
        <section className="min-h-screen flex flex-col items-center justify-center px-4 py-12 relative">
            {/* Floating hearts animation */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                {[...Array(6)].map((_, i) => (
                    <div
                        key={i}
                        className="absolute animate-float"
                        style={{
                            left: `${Math.random() * 100}%`,
                            animationDelay: `${i * 0.5}s`,
                            animationDuration: `${3 + Math.random() * 2}s`,
                        }}
                    >
                        <Heart
                            className="text-pink-300 opacity-30"
                            size={20 + Math.random() * 20}
                        />
                    </div>
                ))}
            </div>

            <div
                className={`transition-all duration-1000 ${
                    isVisible
                        ? "opacity-100 translate-y-0"
                        : "opacity-0 translate-y-10"
                }`}
            >
                {/* Title */}
                <div className="text-center mb-12">
                    <div className="flex items-center justify-center gap-2 mb-4">
                        <Sparkles
                            className="text-yellow-500 animate-pulse"
                            size={24}
                        />
                        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-600 via-pink-600 to-red-500">
                            Chủ Nhân Của Ngày Hôm Nay
                        </h2>
                        <Sparkles
                            className="text-yellow-500 animate-pulse"
                            size={24}
                        />
                    </div>
                    <p className="text-gray-600 text-lg">
                        Người đặc biệt nhất hôm nay
                    </p>
                </div>

                {/* Photo frame */}
                <div className="relative group">
                    {/* Decorative elements */}
                    <div className="absolute -inset-4 bg-gradient-to-r from-purple-400 via-pink-400 to-red-400 rounded-3xl blur-xl opacity-50 group-hover:opacity-75 transition-opacity duration-500" />

                    <div className="relative bg-white rounded-3xl shadow-2xl p-4 sm:p-6 lg:p-8">
                        {/* Corner decorations */}
                        <div className="absolute top-2 left-2 text-yellow-400 text-2xl">
                            ✨
                        </div>
                        <div className="absolute top-2 right-2 text-pink-400 text-2xl">
                            🎀
                        </div>
                        <div className="absolute bottom-2 left-2 text-red-400 text-2xl">
                            🎈
                        </div>
                        <div className="absolute bottom-2 right-2 text-purple-400 text-2xl">
                            🎁
                        </div>

                        {/* Photo container */}
                        <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-purple-100 via-pink-100 to-blue-100">
                            {photoUrl ? (
                                <>
                                    <div className="relative w-full max-w-md mx-auto aspect-[3/4]">
                                        <Image
                                            src={photoUrl}
                                            alt={`${name} - Birthday Photo`}
                                            fill
                                            className="object-contain group-hover:scale-105 transition-transform duration-500"
                                            priority
                                        />
                                    </div>
                                    {/* Overlay effect on hover - covers entire container */}
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
                                </>
                            ) : (
                                <div className="flex flex-col items-center justify-center w-full max-w-md mx-auto aspect-[3/4] p-8">
                                    <div className="w-32 h-32 rounded-full bg-gradient-to-br from-purple-400 via-pink-400 to-red-400 flex items-center justify-center mb-6 shadow-xl group-hover:scale-110 transition-transform duration-500">
                                        <Camera
                                            className="text-white"
                                            size={64}
                                        />
                                    </div>
                                    <p className="text-gray-500 text-center text-lg font-medium">
                                        Thêm ảnh của người sinh nhật vào đây
                                    </p>
                                    <p className="text-gray-400 text-sm mt-2 text-center">
                                        Để làm trang này thêm đặc biệt
                                    </p>
                                </div>
                            )}
                        </div>

                        {/* Name plate */}
                        <div className="mt-6 text-center">
                            <div className="inline-block bg-gradient-to-r from-purple-500 via-pink-500 to-red-500 rounded-full px-8 py-3 shadow-lg">
                                <p className="text-white font-bold text-xl lg:text-2xl flex items-center gap-2">
                                    <Heart className="fill-white" size={20} />
                                    {name}
                                    <Heart className="fill-white" size={20} />
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Decorative text */}
                <div className="text-center mt-8 space-y-2">
                    <p className="text-gray-600 text-base lg:text-lg italic">
                        "Một tuổi mới tuyệt vời đang chờ đón cậu!"
                    </p>
                    <div className="flex items-center justify-center gap-2 text-2xl">
                        <span>🎂</span>
                        <span>🎉</span>
                        <span>🎊</span>
                        <span>🎈</span>
                        <span>🎁</span>
                    </div>
                </div>
            </div>

            <style jsx>{`
                @keyframes float {
                    0%,
                    100% {
                        transform: translateY(100vh) rotate(0deg);
                        opacity: 0;
                    }
                    10% {
                        opacity: 0.3;
                    }
                    90% {
                        opacity: 0.3;
                    }
                    50% {
                        transform: translateY(-10vh) rotate(360deg);
                        opacity: 0.3;
                    }
                }
                .animate-float {
                    animation: float linear infinite;
                }
            `}</style>
        </section>
    );
}
