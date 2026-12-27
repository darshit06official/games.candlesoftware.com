"use client";

import React, { useEffect, useMemo, useRef } from "react";
import Image from "next/image";

export default function ScreenshotSlider({
  screenshots = [],
  gameName = "Game",
  isPortrait = true,
}) {
  const sliderRef = useRef(null);
  const isDraggingRef = useRef(false);
  const dragStartXRef = useRef(0);
  const dragStartScrollRef = useRef(0);

  const validScreenshots = useMemo(() => {
    return screenshots.filter((item) => item && item.trim() !== "");
  }, [screenshots]);

  const sliderItems = useMemo(() => {
    return [...validScreenshots, ...validScreenshots, ...validScreenshots];
  }, [validScreenshots]);

  useEffect(() => {
    const slider = sliderRef.current;
    if (!slider || validScreenshots.length === 0) return;

    let animationFrameId;
    let lastTime = performance.now();

    // Speed increase/decrease yahan se karo
    const speed = 100;

    const startFromMiddle = () => {
      const oneSetWidth = slider.scrollWidth / 3;
      if (oneSetWidth > 0) {
        slider.scrollLeft = oneSetWidth;
      }
    };

    const timer = setTimeout(startFromMiddle, 300);

    const animateSlider = (currentTime) => {
      const deltaTime = currentTime - lastTime;
      lastTime = currentTime;

      if (!isDraggingRef.current && slider.scrollWidth > slider.clientWidth) {
        const oneSetWidth = slider.scrollWidth / 3;

        // Right to left movement
        slider.scrollLeft += (speed * deltaTime) / 1000;

        // Infinite loop reset
        if (slider.scrollLeft >= oneSetWidth * 2) {
          slider.scrollLeft -= oneSetWidth;
        }

        if (slider.scrollLeft <= 0) {
          slider.scrollLeft += oneSetWidth;
        }
      }

      animationFrameId = requestAnimationFrame(animateSlider);
    };

    animationFrameId = requestAnimationFrame(animateSlider);

    return () => {
      clearTimeout(timer);
      cancelAnimationFrame(animationFrameId);
    };
  }, [validScreenshots.length]);

  const handlePointerDown = (event) => {
    const slider = sliderRef.current;
    if (!slider) return;

    isDraggingRef.current = true;
    dragStartXRef.current = event.clientX;
    dragStartScrollRef.current = slider.scrollLeft;
    slider.setPointerCapture?.(event.pointerId);
  };

  const handlePointerMove = (event) => {
    const slider = sliderRef.current;
    if (!slider || !isDraggingRef.current) return;

    event.preventDefault();

    const walk = (event.clientX - dragStartXRef.current) * 1.25;
    slider.scrollLeft = dragStartScrollRef.current - walk;
  };

  const stopDragging = (event) => {
    isDraggingRef.current = false;

    const slider = sliderRef.current;

    if (slider && event?.pointerId !== undefined) {
      try {
        slider.releasePointerCapture?.(event.pointerId);
      } catch {
        // pointer already released
      }
    }
  };

  if (validScreenshots.length === 0) {
    return (
      <div className="mt-10 rounded-[34px] bg-white p-8 text-center shadow-[0_18px_40px_rgba(0,0,0,0.14)]">
        <p className="text-lg font-black text-black/60">
          Screenshots coming soon.
        </p>
      </div>
    );
  }

  return (
    <div className="relative left-1/2 mt-10 w-screen -translate-x-1/2 overflow-hidden">
      <div className="pointer-events-none absolute left-0 top-0 z-10 h-full w-12 bg-gradient-to-r from-[#FFF2CE] to-transparent sm:w-24" />
      <div className="pointer-events-none absolute right-0 top-0 z-10 h-full w-12 bg-gradient-to-l from-[#FFF2CE] to-transparent sm:w-24" />

      <div
        ref={sliderRef}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={stopDragging}
        onPointerLeave={stopDragging}
        onPointerCancel={stopDragging}
        style={{
          scrollbarWidth: "none",
          msOverflowStyle: "none",
        }}
        className="flex cursor-grab select-none gap-5 overflow-x-auto px-5 pb-5 active:cursor-grabbing [&::-webkit-scrollbar]:hidden sm:gap-7 sm:px-7 lg:gap-8 lg:px-10"
      >
        {sliderItems.map((screenshot, index) => (
          <div
            key={`${screenshot}-${index}`}
            className={`relative shrink-0 overflow-hidden rounded-[30px] bg-white shadow-[0_18px_40px_rgba(0,0,0,0.14)] ${
              isPortrait
                ? "aspect-[9/16] w-[250px] sm:w-[300px] lg:w-[340px]"
                : "aspect-video w-[340px] sm:w-[580px] lg:w-[760px]"
            }`}
          >
            <Image
              src={screenshot}
              alt={`${gameName} screenshot ${
                (index % validScreenshots.length) + 1
              }`}
              fill
              sizes={
                isPortrait
                  ? "(max-width: 640px) 250px, (max-width: 1024px) 300px, 340px"
                  : "(max-width: 640px) 340px, (max-width: 1024px) 580px, 760px"
              }
              className="object-cover"
              draggable={false}
            />
          </div>
        ))}
      </div>
    </div>
  );
}