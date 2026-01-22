"use client";

import { useEffect } from "react";

export function useCollision(
  activeRef: React.RefObject<HTMLElement>,
  boundaryRef: React.RefObject<HTMLElement> | null,
  callback: (
    isColliding: boolean,
    verticalPosition: "above" | "below" | "inside",
  ) => void,
) {
  // Removed unused ref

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
      // Check if rects intersect with a small threshold to prevent flickering
      const threshold = 5; // px
      const isColliding = !(
        activeRect.right < boundaryRect.left + threshold ||
        activeRect.left > boundaryRect.right - threshold ||
        activeRect.bottom < boundaryRect.top + threshold ||
        activeRect.top > boundaryRect.bottom - threshold
      );

      let verticalPosition: "above" | "below" | "inside" = "inside";
      if (activeRect.bottom < boundaryRect.top + threshold) {
        verticalPosition = "above";
      } else if (activeRect.top > boundaryRect.bottom - threshold) {
        verticalPosition = "below";
      }

      // Always callback with the latest state
      // We removed the generic check 'isCollidingRef.current !== isColliding'
      // because we also care if the position changes (e.g. inside -> above)
      // optimization: check both
      // For now, let's just callback. Optimization can be added if perf issues arise.
      callback(isColliding, verticalPosition);

      animationFrameId = requestAnimationFrame(checkCollision);
    };

    animationFrameId = requestAnimationFrame(checkCollision);

    return () => {
      cancelAnimationFrame(animationFrameId);
    };
  }, [activeRef, boundaryRef, callback]);
}
