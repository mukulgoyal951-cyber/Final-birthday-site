"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import confetti from "canvas-confetti";
import Image from "next/image";

const rewards = [
  {
    image: "/PNG/Dji.png",
    title: "🧠 Memory Master Unlocked",
    subtitle: "🎮 Level 23 Cleared",
  },
  {
    image: "/PNG/Klu.png",
    title: "some refreshment 🥤",
    subtitle: "ek thick coffee andar baki ki line aap compelete kro",
  },
  {
    image: "/PNG/Reward3.png",
    title: "️ complementary momos with coffee✨",
    subtitle: "Enjoy your meal 😋",
  },
];

export default function FinalGiftScreen({ onReplay }) {
  const [opened, setOpened] = useState(false);
  const [rewardIndex, setRewardIndex] = useState(0);
  const [showRewards, setShowRewards] = useState(false);
  const [showWishButton, setShowWishButton] = useState(false);
  const [showMessage, setShowMessage] = useState(false);
  const [fadeOut, setFadeOut] = useState(false);
  const [claiming, setClaiming] = useState(false);
  useEffect(() => {
  rewards.forEach((reward) => {
    const img = new window.Image();
    img.src = reward.image;
  });
}, []);

useEffect(() => {
  if (!opened) return;

  confetti({
    particleCount: 220,
    spread: 120,
    origin: { y: 0.6 },
  });

  const timer = setTimeout(() => {
  setShowRewards(true);
}, 700);

  return () => clearTimeout(timer);
}, [opened]);

  const handleClaim = () => {
    if (claiming) return;

    setClaiming(true);

    confetti({
      particleCount: 120,
      spread: 90,
      origin: { y: 0.55 },
    });

    setTimeout(() => {
      if (rewardIndex < rewards.length - 1) {
        setRewardIndex((prev) => prev + 1);
      } else {
        setShowWishButton(true);
      }

      setClaiming(false);
    }, 500);
  };

  const handleReplay = () => {
    setFadeOut(true);

    setTimeout(() => {
      setOpened(false);
      setRewardIndex(0);
      setShowRewards(false);
      setShowWishButton(false);
      setShowMessage(false);
      setFadeOut(false);

      if (onReplay) onReplay();
    }, 800);
  };

  return (
    <AnimatePresence>
      {!fadeOut && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="relative flex flex-col items-center justify-center min-h-[100dvh] text-center px-4 overflow-hidden"
        >
          {/* Floating Particles */}
          {[...Array(25)].map((_, i) => (
            <motion.span
              key={i}
              className="absolute text-pink-300/20 text-xl pointer-events-none"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
              }}
              animate={{
                y: [0, -25, 0],
                opacity: [0.2, 0.7, 0.2],
                rotate: [0, 180, 360],
              }}
              transition={{
                repeat: Infinity,
                duration: 4 + Math.random() * 4,
              }}
            >
              ✦
            </motion.span>
          ))}

          {/* Gift */}
          {!opened && (
            <>
              <motion.div
                animate={{
                  y: [0, -15, 0],
                  scale: [1, 1.08, 1],
                }}
                transition={{
                  repeat: Infinity,
                  duration: 1.5,
                }}
                onClick={() => setOpened(true)}
                className="cursor-pointer text-8xl select-none"
              >
                🎁
              </motion.div>

              <motion.p
                animate={{ opacity: [0.6, 1, 0.6] }}
                transition={{ repeat: Infinity, duration: 2 }}
                className="mt-5 text-white/80 text-lg"
              >
                Tap the gift 🎁
              </motion.p>
            </>
          )}

          {/* Rewards */}
          {showRewards && !showWishButton && !showMessage && (
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={rewardIndex}
                initial={{
                  opacity: 0,
                  scale: 0.3,
                  rotate: -8,
                }}
                animate={{
                  opacity: 1,
                  scale: 1,
                  rotate: 0,
                }}
                exit={{
                  opacity: 0,
                  scale: 0.2,
                  rotate: 8,
                }}
                transition={{
                  type: "spring",
                  stiffness: 180,
                  damping: 14,
}}
                className="relative w-full max-w-md flex flex-col items-center"
              >
                <div className="absolute -inset-10 bg-pink-500/20 blur-3xl rounded-full" />

                <div className="relative">
                  <motion.h2
                    animate={{ scale: [1, 1.05, 1] }}
                    transition={{
                      repeat: Infinity,
                      duration: 2,
                    }}
                    className="text-3xl md:text-4xl font-bold text-pink-400 mb-2"
                  >
                    Your Reward ✨
                  </motion.h2>

                  <p className="text-pink-300/70 mb-6 font-medium tracking-wider">
                    Reward {rewardIndex + 1} of {rewards.length}
                  </p>

                  <motion.div
                    animate={{
                      y: [0, -12, 0],
                    }}
                    transition={{
                      repeat: Infinity,
                      duration: 2,
                    }}
                    className="flex justify-center"
                  >
                    <Image
                 src={rewards[rewardIndex].image}
                  alt={rewards[rewardIndex].title}
                  width={220}
                  height={220}
                  priority={rewardIndex === 0}
                  quality={100}
                  loading="eager"
                  className="object-contain max-h-[180px] md:max-h-[220px] w-auto drop-shadow-[0_0_40px_rgba(236,72,153,0.9)]"
/>
                  </motion.div>

                  <h3 className="text-xl md:text-2xl font-bold text-white mt-4">
                    {rewards[rewardIndex].title}
                  </h3>

                  <p className="text-white/60 mt-2">
                    {rewards[rewardIndex].subtitle}
                  </p>

                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={handleClaim}
                    disabled={claiming}
                    className="mt-5 px-8 py-3 rounded-full
                    bg-gradient-to-r from-pink-500 via-fuchsia-500 to-purple-600
                    text-white font-bold text-lg
                    shadow-[0_0_35px_rgba(236,72,153,0.9)]"
                  >
                    {claiming ? "Collecting..." : "Claim Reward 🎁"}
                  </motion.button>
                </div>
              </motion.div>
            </AnimatePresence>
          )}

          {/* Continue Button */}
          {showWishButton && !showMessage && (
            <motion.div
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
            >
              <motion.h2
                animate={{ scale: [1, 1.05, 1] }}
                transition={{
                  repeat: Infinity,
                  duration: 2,
                }}
                className="text-4xl font-bold text-pink-400 mb-6"
              >
                All Rewards Claimed ✨
              </motion.h2>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setShowMessage(true)}
                className="px-10 py-4 rounded-full
                bg-gradient-to-r from-pink-500 to-purple-600
                text-white font-bold text-lg
                shadow-[0_0_35px_rgba(236,72,153,0.9)]"
              >
                Continue To Final Wish 💌
              </motion.button>
            </motion.div>
          )}

          {/* Final Message */}
          {showMessage && (
            <motion.div
              initial={{
                opacity: 0,
                scale: 0.7,
              }}
              animate={{
                opacity: 1,
                scale: 1,
              }}
              transition={{
                type: "spring",
                stiffness: 120,
              }}
              className="relative mt-6 max-w-2xl"
            >
              <div className="absolute -inset-5 bg-pink-500/20 blur-3xl rounded-3xl" />

              <div className="relative">
                <motion.h2
                  animate={{
                    scale: [1, 1.05, 1],
                  }}
                  transition={{
                    repeat: Infinity,
                    duration: 2,
                  }}
                  className="text-4xl font-bold text-pink-400 mb-6"
                >
                  Final Birthday Wish 🎂✨
                </motion.h2>

                <div className="text-white text-lg leading-relaxed">
                  <p>
                    Wishing you a very happy birthday once more. Stay happy,
                    and follow your passion.
                  </p>

                  <br />

                  <p>
                    May you get all the happiness,
                    success,and unforgettable memories
                    in your life.✨
                  </p>

                  <br />

                  <p>
                    Keep smiling, keep shining and
                    keep being amazing.
                    and ese hi mera ashirwad aapke sath hai ✋
                  </p>

                  <br />

                  <p className="text-pink-300 font-semibold">
                    Happy Birthday — Mahakal bless you . 🌸
                  </p>
                </div>

                <motion.button
                  whileTap={{ scale: 0.95 }}
                  whileHover={{ scale: 1.05 }}
                  onClick={handleReplay}
                  className="mt-10 px-8 py-3 rounded-full
                  bg-gradient-to-r from-pink-500 to-purple-500
                  text-white font-semibold
                  shadow-[0_0_30px_rgba(236,72,153,0.8)]"
                >
                  Replay 🔁
                </motion.button>
              </div>
            </motion.div>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}