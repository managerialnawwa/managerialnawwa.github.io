type StickerKind = "strawberry" | "sprout" | "sparkle";

export default function BrandStickers({ kind, className = "" }: { kind: StickerKind; className?: string }) {
  if (kind === "strawberry") {
    return <svg className={className} viewBox="0 0 100 110" fill="none" aria-hidden="true"><path d="M49 26C23 14 9 32 14 56c5 25 25 44 39 44 18 0 38-24 38-48 0-24-19-35-42-26Z" fill="#FF0E6B" stroke="white" strokeWidth="7" strokeLinejoin="round"/><path d="M49 29C39 12 43 3 53 8c6 3 7 11 7 14 12-13 24-10 22 1-1 9-12 14-23 15-7-1-13-3-18-9-7 4-17 2-19-5-3-10 9-14 27 5Z" fill="#A9D817" stroke="white" strokeWidth="6" strokeLinejoin="round"/><g fill="white"><ellipse cx="33" cy="49" rx="3" ry="4" transform="rotate(25 33 49)"/><ellipse cx="58" cy="52" rx="3" ry="4" transform="rotate(25 58 52)"/><ellipse cx="75" cy="61" rx="3" ry="4" transform="rotate(25 75 61)"/><ellipse cx="44" cy="72" rx="3" ry="4" transform="rotate(25 44 72)"/><ellipse cx="62" cy="80" rx="3" ry="4" transform="rotate(25 62 80)"/><ellipse cx="28" cy="65" rx="3" ry="4" transform="rotate(25 28 65)"/></g></svg>;
  }
  if (kind === "sprout") {
    return <svg className={className} viewBox="0 0 110 100" fill="none" aria-hidden="true"><path d="M55 88C52 58 59 41 75 28" stroke="white" strokeWidth="14" strokeLinecap="round"/><path d="M55 88C52 58 59 41 75 28" stroke="#075B38" strokeWidth="7" strokeLinecap="round"/><path d="M50 65C15 66 8 46 11 28c18-2 38 6 47 30" fill="#075B38" stroke="white" strokeWidth="7" strokeLinejoin="round"/><path d="M57 59C55 27 76 13 98 12c5 27-9 46-41 47Z" fill="#075B38" stroke="white" strokeWidth="7" strokeLinejoin="round"/></svg>;
  }
  return <svg className={className} viewBox="0 0 80 80" fill="none" aria-hidden="true"><path d="M40 5c5 19 11 25 30 35-19 5-25 11-30 30C35 51 29 45 10 40 29 30 35 24 40 5Z" fill="white" stroke="white" strokeWidth="4" strokeLinejoin="round"/></svg>;
}
