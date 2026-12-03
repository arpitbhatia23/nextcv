"use client";

import React, { useState } from "react";
import Image from "next/image";
import { ImageOff, Sparkles } from "lucide-react";

/**
 * ProductScreenshot
 *
 * Reusable screenshot display component with an editorial ivory frame
 * and an accessible placeholder when the image is unavailable.
 */
export default function ProductScreenshot({
  src,
  alt = "NextCV product screenshot",
  caption,
  aspectRatio = "aspect-16/10",
  label,
  priority = false,
  className = "",
}) {
  const [hasError, setHasError] = useState(false);

  // Derive a user-friendly filename from src
  const filename = src ? src.split("/").pop() : "screenshot.webp";

  return (
    <figure className={`group my-4 w-full ${className}`}>
      <div
        className={`relative w-full overflow-hidden border border-[#EAE8E0] bg-[#F5F3EC] transition-colors duration-300 ${aspectRatio}`}
      >
        {/* Browser window header */}
        <div className="flex h-9 w-full items-center justify-between border-b border-[#EAE8E0] bg-[#FFFEF9] px-3.5">
          <div className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-[#DAD8CF]" />
            <span className="h-2 w-2 rounded-full bg-[#DAD8CF]" />
            <span className="h-2 w-2 rounded-full bg-[#DAD8CF]" />
          </div>

          <span className="truncate px-2 font-mono text-[10px] tracking-wide text-[#777970]">
            {label || "NextCV Workspace"}
          </span>

          <div className="w-10" />
        </div>

        {/* Screenshot content */}
        <div className="relative h-[calc(100%-2.25rem)] w-full">
          {!hasError && src ? (
            <Image
              src={src}
              alt={alt}
              fill
              priority={priority}
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 80vw, 1100px"
              className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.01]"
              onError={() => setHasError(true)}
            />
          ) : (
            <div className="flex h-full w-full flex-col items-center justify-center p-6 text-center">
              <div className="mb-4 flex h-12 w-12 items-center justify-center border border-[#EAE8E0] bg-[#FFFEF9] text-[#68769D]">
                <ImageOff className="h-5 w-5" aria-hidden="true" />
              </div>

              <p className="font-mono text-xs font-medium text-[#24231F]">{filename}</p>

              <p className="mt-2 max-w-sm text-xs leading-5 text-[#62645D]">
                Application capture placeholder. Replace with actual screenshot of{" "}
                <span className="font-medium text-[#68769D]">{label || filename}</span>.
              </p>

              <div className="mt-4 inline-flex items-center gap-1.5 border border-[#EAE8E0] bg-[#FFFEF9] px-3 py-1.5 text-[10px] font-medium text-[#777970]">
                <Sparkles className="h-3 w-3 text-[#68769D]" />
                NextCV Product Interface
              </div>
            </div>
          )}
        </div>
      </div>

      {caption && (
        <figcaption className="mt-3 text-center text-xs leading-5 text-[#777970]">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}
