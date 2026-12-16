type AppLogoProps = {
  slug: string;
  name: string;
  size?: "sm" | "md" | "lg";
};

const LOGO_META: Record<
  string,
  { monogram: string; bg: string; text: string; ring: string }
> = {
  nusapay: {
    monogram: "NP",
    bg: "bg-[#E6F4FA]",
    text: "text-[#007AA8]",
    ring: "border-[#B8E1F2]",
  },
  dompetkita: {
    monogram: "DK",
    bg: "bg-[#EAF6EF]",
    text: "text-[#197352]",
    ring: "border-[#BFE3CE]",
  },
  belajarplus: {
    monogram: "B+",
    bg: "bg-[#F3EFFA]",
    text: "text-[#7256A8]",
    ring: "border-[#D7CBEF]",
  },
  kelasku: {
    monogram: "KK",
    bg: "bg-[#FFF1E6]",
    text: "text-[#EF6C00]",
    ring: "border-[#FCD9BA]",
  },
  pasarkita: {
    monogram: "PK",
    bg: "bg-[#FCEEF0]",
    text: "text-[#B93A43]",
    ring: "border-[#F4C8CE]",
  },
  belanjago: {
    monogram: "BG",
    bg: "bg-[#EAF2FF]",
    text: "text-[#1D5FBF]",
    ring: "border-[#C4DAFA]",
  },
};

const SIZE_CLASSES: Record<"sm" | "md" | "lg", string> = {
  sm: "h-10 w-10 rounded-[10px] text-[14px]",
  md: "h-12 w-12 rounded-[12px] text-[16px]",
  lg: "h-16 w-16 rounded-[14px] text-[20px]",
};

export function AppLogo({ slug, name, size = "md" }: AppLogoProps) {
  const meta = LOGO_META[slug] ?? {
    monogram: name.slice(0, 2).toUpperCase(),
    bg: "bg-brand-soft",
    text: "text-brand",
    ring: "border-border",
  };

  return (
    <div
      aria-label={`Logo ${name}`}
      className={`flex shrink-0 items-center justify-center border font-bold tracking-tight ${SIZE_CLASSES[size]} ${meta.bg} ${meta.text} ${meta.ring}`}
    >
      {meta.monogram}
    </div>
  );
}
