"use client";

import { useState, useRef } from "react";
import HeroSection from "@/components/hero-section";
import PhotoSection from "@/components/photo-section";
import WishesSection from "@/components/wishes-section";
import OutroSection from "@/components/outro-section";
import FloatingDecorations from "@/components/floating-decorations";

export default function Home() {
    const [showWishes, setShowWishes] = useState(false);
    const wishesRef = useRef<HTMLDivElement>(null);

    // Get values from environment variables
    const FRIEND_NAME = process.env.NEXT_PUBLIC_FRIEND_NAME || "Tên bạn";
    const AGE = parseInt(process.env.NEXT_PUBLIC_AGE || "20");
    const YOUR_NAME = process.env.NEXT_PUBLIC_YOUR_NAME || "Tên của bạn";
    const PHOTO_URL = process.env.NEXT_PUBLIC_PHOTO_URL;

    const handleOpenWishes = () => {
        setShowWishes(true);
        setTimeout(() => {
            wishesRef.current?.scrollIntoView({ behavior: "smooth" });
        }, 100);
    };

    return (
        <main className="min-h-screen bg-gradient-to-br from-pink-50 via-purple-50 to-blue-50 overflow-hidden">
            <FloatingDecorations />

            <PhotoSection name={FRIEND_NAME} photoUrl={PHOTO_URL} />

            <HeroSection
                name={FRIEND_NAME}
                age={AGE}
                onOpenWishes={handleOpenWishes}
            />

            {showWishes && (
                <div ref={wishesRef}>
                    <WishesSection onClose={() => setShowWishes(false)} />
                </div>
            )}

            {showWishes && (
                <OutroSection
                    name={YOUR_NAME}
                    onBackToTop={() => setShowWishes(false)}
                />
            )}
        </main>
    );
}
