import Image from "next/image";
import clsx from "clsx";

type LogoProps = {
  showWordmark?: boolean;
  showTagline?: boolean;
  className?: string;
};

export default function Logo({
  showWordmark = true,
  showTagline = false,
  className,
}: LogoProps) {
  return (
    <div className={clsx("flex items-center gap-3", className)}>
      <Image
        src="/images/logo.png"
        alt="PrismART Strategies logo"
        width={120}
        height={50}
        priority
        className="w-auto h-10 object-contain"
      />
      {(showWordmark || showTagline) && (
        <div className="leading-tight">
          {showWordmark && (
            <>
              <p className="text-sm tracking-[0.45em] text-white font-semibold uppercase">
                PrismART
              </p>
              <p className="text-[10px] tracking-[0.45em] text-rose-gold uppercase">
                Strategies
              </p>
            </>
          )}
          {showTagline && (
            <p className="text-[9px] tracking-[0.6em] uppercase text-white/70 mt-1">
              Light refracted becomes direction
            </p>
          )}
        </div>
      )}
    </div>
  );
}

