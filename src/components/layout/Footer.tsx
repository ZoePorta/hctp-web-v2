import React from "react";

export const Footer = () => {
  return (
    <footer className="w-full pt-12 pb-6 text-center text-white/40 flex flex-col gap-1.5">
      <p>
        <small className="uppercase tracking-tighter">
          &copy; 2026 Here Comes The Pain. All rights reserved.
        </small>
      </p>
      <p>
        <small className="uppercase tracking-[0.2em] opacity-80">
          Crafted by{" "}
          <a
            href="https://zoecodes.me"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Visit Zoecodes portfolio"
            className="transition-colors duration-300 hover:text-accent-bright"
          >
            Zoecodes
          </a>
        </small>
      </p>
    </footer>
  );
};
