import { LOGO_SRC } from "./logo.js";

export function Mark({ className = "h-9 w-auto", alt = "MineLink" }: { className?: string; alt?: string }) {
  return <img src={LOGO_SRC} alt={alt} className={className} />;
}
