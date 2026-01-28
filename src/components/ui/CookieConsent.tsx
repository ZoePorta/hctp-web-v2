"use client";

import { useState } from "react";
import { GoogleAnalytics } from "@next/third-parties/google";
import { AnimatePresence, motion } from "framer-motion";
import { Cookie } from "lucide-react";
import { useIsomorphicLayoutEffect } from "@/hooks/use-isomorphic-layout-effect";

export const CookieConsent = () => {
  const [consent, setConsent] = useState<boolean | null>(null);

  useIsomorphicLayoutEffect(() => {
    // Check if user has already made a choice
    const saved = localStorage.getItem("cookie_consent");
    if (saved !== null) {
      setConsent(saved === "true");
    }
  }, []);

  const handleAccept = () => {
    localStorage.setItem("cookie_consent", "true");
    setConsent(true);
  };

  const handleDecline = () => {
    localStorage.setItem("cookie_consent", "false");
    setConsent(false);
  };

  return (
    <>
      {/* Conditionally render Google Analytics based on consent */}
      {consent === true && (
        <GoogleAnalytics gaId={process.env.NEXT_PUBLIC_GA_ID!} />
      )}

      <AnimatePresence>
        {consent === null && (
          <motion.div
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 100, opacity: 0 }}
            transition={{ duration: 0.5, ease: "circOut" }}
            className="fixed bottom-0 left-0 right-0 z-100 p-4 md:p-6"
          >
            <div className="mx-auto max-w-5xl overflow-hidden rounded-xl border border-white/10 bg-[#050505]/90 pl-6 pr-6 pt-6 pb-6 shadow-2xl backdrop-blur-xl md:flex md:items-center md:justify-between md:gap-8">
              <div className="mb-6 flex-1 md:mb-0">
                <div className="mb-2 flex items-center gap-2 text-[#8B0000]">
                  <Cookie size={20} />
                  <h3 className="font-heading text-lg font-bold tracking-widest text-white">
                    COOKIE POLICY
                  </h3>
                </div>
                <p className="font-body text-sm leading-relaxed text-gray-400">
                  We use cookies to analyze traffic and enhance your experience
                  in the Lounge. Your privacy is paramount. By accepting, you
                  agree to our use of analytics.
                </p>
              </div>

              <div className="flex flex-col gap-3 sm:flex-row">
                <button
                  onClick={handleDecline}
                  className="font-ui group relative flex cursor-pointer items-center justify-center overflow-hidden rounded-md border border-white/20 px-6 py-2.5 text-xs font-bold uppercase tracking-wider text-white transition-all duration-300 hover:border-white/40 hover:bg-white/5"
                >
                  <span className="relative z-10 opacty-80 group-hover:opacity-100">
                    Decline
                  </span>
                </button>

                <button
                  onClick={handleAccept}
                  className="font-ui group relative flex cursor-pointer items-center justify-center overflow-hidden rounded-md bg-[#8B0000] px-8 py-2.5 text-xs font-bold uppercase tracking-wider text-white transition-all duration-300 hover:bg-red-900 hover:shadow-[0_0_20px_rgba(139,0,0,0.4)]"
                >
                  <span className="relative z-10">Accept Entry</span>
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
