import type { ImgHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

type ZerusLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src"> & {
  tone?: "graphite" | "white" | "auto";
};

export function ZerusLogo({
  alt = "",
  className,
  tone = "auto",
  ...props
}: ZerusLogoProps) {
  const accessibilityProps = alt
    ? { role: "img" as const, "aria-label": alt }
    : { "aria-hidden": true as const };

  return (
    <span
      {...accessibilityProps}
      className={cn("relative inline-block", className)}
    >
      {tone === "auto" ? (
        <>
          <img
            {...props}
            src="/zerus-logo.svg"
            alt=""
            className="grimoire-logo-light h-full w-full"
          />
          <img
            {...props}
            src="/zerus-logo-white.svg"
            alt=""
            className="grimoire-logo-dark h-full w-full"
          />
        </>
      ) : (
        <img
          {...props}
          src={tone === "white" ? "/zerus-logo-white.svg" : "/zerus-logo.svg"}
          alt=""
          className="h-full w-full"
        />
      )}
    </span>
  );
}
