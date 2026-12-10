import Image from "next/image";
import { cn } from "@/lib/cn";
import { SITE } from "@/lib/site";

type LogoProps = {
  variant?: "header" | "footer";
  invert?: boolean;
  className?: string;
  preload?: boolean;
};

const logoSrc = "/brand/wyndcore-logo-full.png";

export function Logo({
  variant = "header",
  invert = false,
  className,
  preload = false,
}: LogoProps) {
  return (
    <Image
      src={logoSrc}
      alt={SITE.name}
      width={3000}
      height={726}
      preload={preload}
      sizes={
        variant === "footer"
          ? "(min-width: 768px) 320px, 280px"
          : "(min-width: 768px) 260px, 220px"
      }
      className={cn(
        "block h-auto w-auto max-w-full shrink-0 object-contain",
        variant === "header" ? "h-11 md:h-12" : "h-14 md:h-16",
        invert && "brightness-0 invert",
        className,
      )}
    />
  );
}
