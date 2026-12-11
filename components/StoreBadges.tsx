import Image from "next/image";
import AppleBadge from "@/public/appstore-badge.svg";
import GoogleBadge from "@/public/googleplay-badge.png";
import { STORE_URL } from "@/lib/button-styles";

interface StoreBadgesProps {
  centered?: boolean;
  size?: "sm" | "md";
}

export default function StoreBadges({
  centered = false,
  size = "md",
}: StoreBadgesProps) {
  const heightClass = size === "sm" ? "h-10" : "h-12";

  return (
    <div
      className={`flex flex-wrap items-center gap-2.5 sm:gap-3 ${
        centered ? "justify-center" : ""
      }`}
    >
      <a
        href={STORE_URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Download on the App Store"
        className={`inline-block ${heightClass} transition hover:-translate-y-px hover:opacity-90`}
      >
        <Image
          src={AppleBadge}
          alt="Download on the App Store"
          width={144}
          height={48}
          className="h-full w-auto"
        />
      </a>
      <a
        href={STORE_URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Get it on Google Play"
        className={`inline-block ${heightClass} transition hover:-translate-y-px hover:opacity-90`}
      >
        <Image
          src={GoogleBadge}
          alt="Get it on Google Play"
          width={162}
          height={48}
          className="h-full w-auto"
        />
      </a>
    </div>
  );
}
