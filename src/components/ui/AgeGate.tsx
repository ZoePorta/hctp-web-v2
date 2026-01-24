"use client";

import { useEffect, useState } from "react";
import { useIsomorphicLayoutEffect } from "@/hooks/use-isomorphic-layout-effect";
import { headingFont, uiFont } from "@/styles/fonts";

const AGE_VERIFIED_KEY = "hctp-age-verified";

export function AgeGate() {
  const [status, setStatus] = useState<"loading" | "verified" | "unverified">(
    "loading",
  );

  useIsomorphicLayoutEffect(() => {
    // Check session storage on mount
    const isVerified = sessionStorage.getItem(AGE_VERIFIED_KEY);
    setStatus(isVerified ? "verified" : "unverified");
  }, []);

  useEffect(() => {
    if (status === "unverified") {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }

    return () => {
      document.body.style.overflow = "unset";
    };
  }, [status]);

  const handleEnter = () => {
    sessionStorage.setItem(AGE_VERIFIED_KEY, "true");
    setStatus("verified");
  };

  const handleExit = () => {
    window.location.href = "https://www.google.com/";
  };

  if (status === "verified") return null;

  return (
    <div className="fixed inset-0 z-100 flex items-center justify-center bg-black">
      {status === "unverified" && (
        <div className="flex flex-col items-center gap-12 p-4 text-center">
          <div className="space-y-4">
            <h1
              className={`${headingFont.className} text-4xl text-white md:text-6xl`}
            >
              RESTRICTED ACCESS
            </h1>
            <p className={`${uiFont.className} text-lg text-neutral-400`}>
              Are you of legal age to enter?
            </p>
          </div>

          <div className="flex gap-8">
            <button
              onClick={handleEnter}
              className={`${uiFont.className} text-xl tracking-widest text-white transition-colors hover:text-red-500`}
            >
              ENTER
            </button>
            <button
              onClick={handleExit}
              className={`${uiFont.className} text-xl tracking-widest text-neutral-500 transition-colors hover:text-white`}
            >
              EXIT
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
