"use client";

import React, { createContext, useContext, useState, useMemo } from "react";

interface UIContextType {
  collisions: Record<string, boolean>;
  setCollision: (id: string, isColliding: boolean) => void;
  headerRef: React.RefObject<HTMLElement> | null;
  setHeaderRef: (ref: React.RefObject<HTMLElement>) => void;
}

const UIContext = createContext<UIContextType | undefined>(undefined);

export function UIProvider({ children }: { children: React.ReactNode }) {
  const [collisions, setCollisions] = useState<Record<string, boolean>>({});
  const [headerRef, setHeaderRefState] =
    useState<React.RefObject<HTMLElement> | null>(null);

  const setCollision = (id: string, isColliding: boolean) => {
    setCollisions((prev) => {
      // Prevent unnecessary state updates if value hasn't changed
      if (prev[id] === isColliding) return prev;
      return { ...prev, [id]: isColliding };
    });
  };

  const setHeaderRef = (ref: React.RefObject<HTMLElement>) => {
    setHeaderRefState(ref);
  };

  const value = useMemo(
    () => ({ collisions, setCollision, headerRef, setHeaderRef }),
    [collisions, headerRef],
  );

  return <UIContext.Provider value={value}>{children}</UIContext.Provider>;
}

export function useUI() {
  const context = useContext(UIContext);
  if (context === undefined) {
    throw new Error("useUI must be used within a UIProvider");
  }
  return context;
}
