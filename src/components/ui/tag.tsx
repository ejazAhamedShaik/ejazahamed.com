interface TagProps {
  label: string;
  variant?: "default" | "accent" | "subtle";
  size?: "sm" | "md";
}

export function Tag({ label, variant = "default", size = "sm" }: TagProps) {
  const base =
    "inline-flex items-center rounded-full font-mono tracking-wide border transition-all duration-200 hover:scale-[1.03]";

  const sizes = {
    sm: "text-[10px] px-2.5 py-0.5",
    md: "text-xs px-3 py-1",
  };

  const variants = {
    default:
      "bg-surface border-edge text-ink-dim hover:border-violet/30 hover:shadow-[0_0_12px_rgba(124,111,224,0.3)]",
    accent:
      "bg-violet-dim border-violet/20 text-violet-light hover:border-violet/40 hover:shadow-[0_0_12px_rgba(124,111,224,0.4)]",
    subtle:
      "bg-transparent border-edge-subtle text-ink-ghost hover:border-edge hover:text-ink-dim",
  };

  return (
    <span className={`${base} ${sizes[size]} ${variants[variant]}`}>
      {label}
    </span>
  );
}
