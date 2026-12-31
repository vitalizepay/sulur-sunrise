import type { ReactNode } from "react";

/** The animals hiding behind the painted letters. Each one is drawn on a 100 x 100 board. */
const eye = (x: number, y: number, r = 5) => (
  <>
    <circle cx={x} cy={y} r={r} fill="#16235E" />
    <circle cx={x + r * 0.35} cy={y - r * 0.35} r={r * 0.35} fill="#fff" />
  </>
);
const smile = (x: number, y: number, w = 8) => (
  <path d={`M${x - w} ${y}q${w} ${w} ${w * 2} 0`} fill="none" stroke="#16235E" strokeWidth="3" strokeLinecap="round" />
);

export const creatures: { letter: string; word: string; colour: string; art: ReactNode }[] = [
  {
    letter: "A", word: "ant", colour: "#FFB700",
    art: (
      <>
        <path d="M38 34Q30 12 18 12M62 34Q70 12 82 12" fill="none" stroke="#7A2E1D" strokeWidth="5" strokeLinecap="round" />
        <circle cx="18" cy="12" r="6" fill="#7A2E1D" /><circle cx="82" cy="12" r="6" fill="#7A2E1D" />
        <ellipse cx="50" cy="62" rx="32" ry="36" fill="#B5482F" />
        {eye(38, 54, 6)}{eye(62, 54, 6)}{smile(50, 68)}
      </>
    ),
  },
  {
    letter: "B", word: "bee", colour: "#F26A1B",
    art: (
      <>
        <ellipse cx="22" cy="42" rx="21" ry="14" fill="#CDE9FF" transform="rotate(25 22 42)" />
        <ellipse cx="78" cy="42" rx="21" ry="14" fill="#CDE9FF" transform="rotate(-25 78 42)" />
        <path d="M42 24Q38 8 28 8M58 24Q62 8 72 8" fill="none" stroke="#16235E" strokeWidth="4" strokeLinecap="round" />
        <ellipse cx="50" cy="60" rx="29" ry="38" fill="#FFCB2E" />
        <path d="M22 68h56M25 84h50" stroke="#16235E" strokeWidth="9" />
        {eye(40, 42)}{eye(60, 42)}{smile(50, 51, 6)}
      </>
    ),
  },
  {
    letter: "C", word: "cat", colour: "#D92B36",
    art: (
      <>
        <path d="M18 56V14l22 16h20l22-16v42Z" fill="#F59A3C" />
        <ellipse cx="50" cy="62" rx="34" ry="33" fill="#F59A3C" />
        <path d="M50 30v12M40 32v8M60 32v8" stroke="#C96A14" strokeWidth="4" strokeLinecap="round" />
        {eye(36, 56, 6)}{eye(64, 56, 6)}
        <path d="M45 66h10l-5 6Z" fill="#D92B36" />
        <path d="M42 76q4 5 8-2q4 7 8 2M8 62l18 4M8 76l18-3M92 62l-18 4M92 76l-18-3" fill="none" stroke="#16235E" strokeWidth="2.5" strokeLinecap="round" />
      </>
    ),
  },
  {
    letter: "D", word: "duck", colour: "#1E8A3C",
    art: (
      <>
        <path d="M50 22Q46 6 58 6" fill="none" stroke="#E5AB00" strokeWidth="6" strokeLinecap="round" />
        <circle cx="50" cy="54" r="34" fill="#FFD84F" />
        {eye(37, 46, 6)}{eye(63, 46, 6)}
        <path d="M28 64q22-14 44 0q-22 20-44 0Z" fill="#F26A1B" />
        <path d="M30 64q20 5 40 0" fill="none" stroke="#B8480A" strokeWidth="2.5" />
      </>
    ),
  },
  {
    letter: "E", word: "elephant", colour: "#7B3F98",
    art: (
      <>
        <ellipse cx="17" cy="50" rx="17" ry="25" fill="#7FA6D6" /><ellipse cx="83" cy="50" rx="17" ry="25" fill="#7FA6D6" />
        <ellipse cx="17" cy="51" rx="10" ry="16" fill="#F7B6C8" /><ellipse cx="83" cy="51" rx="10" ry="16" fill="#F7B6C8" />
        <ellipse cx="50" cy="48" rx="30" ry="32" fill="#9CBDE6" />
        {eye(38, 44)}{eye(62, 44)}
        <path d="M50 56V78Q50 92 66 88" fill="none" stroke="#7FA6D6" strokeWidth="15" strokeLinecap="round" />
      </>
    ),
  },
  {
    letter: "F", word: "frog", colour: "#1746C9",
    art: (
      <>
        <circle cx="29" cy="28" r="17" fill="#4DB85B" /><circle cx="71" cy="28" r="17" fill="#4DB85B" />
        <ellipse cx="50" cy="60" rx="40" ry="32" fill="#4DB85B" />
        <circle cx="29" cy="27" r="11" fill="#fff" /><circle cx="71" cy="27" r="11" fill="#fff" />
        {eye(30, 28, 6)}{eye(70, 28, 6)}
        <path d="M26 62q24 22 48 0" fill="none" stroke="#16235E" strokeWidth="4" strokeLinecap="round" />
        <circle cx="20" cy="60" r="5" fill="#F58BA8" /><circle cx="80" cy="60" r="5" fill="#F58BA8" />
      </>
    ),
  },
  {
    letter: "G", word: "giraffe", colour: "#E8590C",
    art: (
      <>
        <path d="M40 24V8M60 24V8" stroke="#A85B1C" strokeWidth="6" strokeLinecap="round" />
        <circle cx="40" cy="7" r="6" fill="#7A3E10" /><circle cx="60" cy="7" r="6" fill="#7A3E10" />
        <ellipse cx="18" cy="34" rx="15" ry="8" fill="#F5B93E" transform="rotate(20 18 34)" /><ellipse cx="82" cy="34" rx="15" ry="8" fill="#F5B93E" transform="rotate(-20 82 34)" />
        <path d="M28 20h44v44q0 34-22 34T28 64Z" fill="#F5B93E" />
        <circle cx="50" cy="28" r="6" fill="#C77A22" /><circle cx="35" cy="58" r="4" fill="#C77A22" /><circle cx="66" cy="60" r="4" fill="#C77A22" />
        {eye(38, 43)}{eye(62, 43)}
        <ellipse cx="50" cy="80" rx="22" ry="15" fill="#FBE0A6" />{smile(50, 81)}
      </>
    ),
  },
  {
    letter: "H", word: "hen", colour: "#0F7F86",
    art: (
      <>
        <path d="M34 28Q28 8 42 14Q46 0 54 12Q68 4 66 28Z" fill="#D92B36" />
        <circle cx="50" cy="54" r="33" fill="#fff" stroke="#E9D5E2" strokeWidth="2" />
        {eye(37, 48)}{eye(63, 48)}
        <path d="M40 58h20L50 72Z" fill="#FFB700" /><path d="M46 72q4 16 8 0Z" fill="#D92B36" />
      </>
    ),
  },
];
