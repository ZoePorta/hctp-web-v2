"use client";

import { useEffect, useRef } from "react";

export function useCollision(
  activeRef: React.RefObject<HTMLElement>,
  boundaryRef: React.RefObject<HTMLElement> | null,
  callback: (isColliding: boolean) => void,
) {
  const isCollidingRef = useRef(false);

  useEffect(() => {
    let animationFrameId: number;

    const checkCollision = () => {
      // Return early if refs are not valid yet
      if (!activeRef?.current || !boundaryRef?.current) {
        animationFrameId = requestAnimationFrame(checkCollision);
        return;
      }

      const activeEl = activeRef.current;
      const boundaryEl = boundaryRef.current;

      const activeRect = activeEl.getBoundingClientRect();
      const boundaryRect = boundaryEl.getBoundingClientRect();

      // Check if rects intersect
      // This logic checks if one rectangle is to the left, right, above, or below the other
      // If none of these are true, they must be overlapping
      const isColliding = !(
        activeRect.right < boundaryRect.left ||
        activeRect.left > boundaryRect.right ||
        activeRect.bottom < boundaryRect.top ||
        activeRect.top > boundaryRect.bottom
      );

      if (isCollidingRef.current !== isColliding) {
        isCollidingRef.current = isColliding;
        callback(isColliding);
      }

      animationFrameId = requestAnimationFrame(checkCollision);
    };

    animationFrameId = requestAnimationFrame(checkCollision);

    return () => {
      cancelAnimationFrame(animationFrameId);
    };
  }, [activeRef, boundaryRef, callback]);
}
