"use client";

import { useState } from "react";
import { Noto_Serif_KR } from "next/font/google";

const serif = Noto_Serif_KR({ weight: ["400", "600"], preload: false });

/* ---------- 타입 ---------- */

type Column = { key: string; label: string };

// rank, name은 고정 열. 그 외 필드는 자유롭게 추가 가능
type Row = { rank: string; name: string; [field: string]: string | number };

type Tournament = {
  id: string;
  year: number;
  title: string;
  detail?: string[];
  columns: Column[]; // 가로스크롤 되는 열 (Rank, Name 제외)
  rows: Row[];
};

/* ---------- 데이터 ---------- */

const BASE_COLUMNS: Column[] = [
  { key: "pts", label: "Pts" },
  { key: "w", label: "W" },
  { key: "d", label: "D" },
  { key: "l", label: "L" },
];

const TOURNAMENTS: Tournament[] = [
  {
    id: "1st-rapid-open",
    year: 2026,
    title: "1st Rapid Tournament [Open]",
    detail: [
      "Date: Mar. 28, 2026",
      "Venue: SNU",
      "Format: 6-Round Swiss",
      "Time Control: 10+5",
      "Rating Cap: None",
      "Eligibility: SNU Members",
    ],
    columns: [...BASE_COLUMNS, {key: "bh", label: "BH"}, {key: "sb", label: "S-B"}],
    rows: [
      { rank: "1",  name: "서명교", pts: 6,   bh: 20,   sb: 20,   w: 6, d: 0, l: 0 },
      { rank: "2",  name: "유수민", pts: 5,   bh: 19.5, sb: 13.5, w: 5, d: 0, l: 1 },
      { rank: "3",  name: "김호신", pts: 4,   bh: 20,   sb: 12,   w: 4, d: 0, l: 2 },
      { rank: "4",  name: "이준수", pts: 4,   bh: 18,   sb: 8,    w: 4, d: 0, l: 2 },
      { rank: "5",  name: "김지훈", pts: 3.5, bh: 16.5, sb: 8.25, w: 3, d: 1, l: 2 },
      { rank: "6",  name: "이지원", pts: 3,   bh: 23.5, sb: 9,    w: 3, d: 0, l: 3 },
      { rank: "7",  name: "이서준", pts: 3,   bh: 22.5, sb: 8.5,  w: 3, d: 0, l: 3 },
      { rank: "8",  name: "홍준기", pts: 3,   bh: 16,   sb: 4,    w: 3, d: 0, l: 3 },
      { rank: "9",  name: "채이환", pts: 3,   bh: 13.5, sb: 4,    w: 3, d: 0, l: 3 },
      { rank: "10", name: "정민기", pts: 2.5, bh: 19.5, sb: 6.75, w: 2, d: 1, l: 3 },
      { rank: "11", name: "김주형", pts: 2,   bh: 19.5, sb: 2.5,  w: 2, d: 0, l: 4 },
      { rank: "12", name: "신상윤", pts: 2,   bh: 15,   sb: 3,    w: 2, d: 0, l: 4 },
      { rank: "13", name: "이현우", pts: 2,   bh: 12.5, sb: 0,    w: 2, d: 0, l: 4 },
      { rank: "14", name: "김도희", pts: 1,   bh: 5,    sb: 0,    w: 1, d: 0, l: 1 },
      { rank: "15", name: "신채환", pts: 0,   bh: 16,   sb: 0,    w: 0, d: 0, l: 6 },
    ],
  },
  {
    id: "1st-rapid-u1500",
    year: 2026,
    title: "1st Rapid Tournament [U1500]",
    detail: [
      "Date: Mar. 28, 2026",
      "Venue: SNU",
      "Format: 6-Round Swiss",
      "Time Control: 10+5",
      "Rating Cap: U1500 Online",
      "Eligibility: SNU Members",
    ],
    columns: [...BASE_COLUMNS, {key: "bh", label: "BH"}, {key: "sb", label: "S-B"}],
    rows: [
      { rank: "1", name: "한찬희",         pts: 5, bh: 19, sb: 14, w: 5, d: 0, l: 1 },
      { rank: "2", name: "정윤석",         pts: 5, bh: 17, sb: 14, w: 5, d: 0, l: 1 },
      { rank: "3", name: "신은혁",         pts: 4, bh: 17, sb: 7,  w: 4, d: 0, l: 2 },
      { rank: "4", name: "김선우",         pts: 3, bh: 19, sb: 8,  w: 3, d: 0, l: 3 },
      { rank: "5", name: "이형주",         pts: 3, bh: 17, sb: 4,  w: 3, d: 0, l: 3 },
      { rank: "6", name: "조경훈",         pts: 2, bh: 19, sb: 2,  w: 2, d: 0, l: 4 },
      { rank: "7", name: "최현수",         pts: 2, bh: 17, sb: 3,  w: 2, d: 0, l: 4 },
      { rank: "8", name: "Torres, Andres", pts: 0, bh: 19, sb: 0,  w: 0, d: 0, l: 6 },
    ]
  },
  {
    id: "2nd-rapid-open",
    year: 2026,
    title: "2nd Rapid Tournament [Open]",
    detail: [
      "Date: Sep. 19, 2026",
      "Venue: SNU",
      "Format: 6-Round Swiss",
      "Time Control: 10+5",
      "Rating Cap: None",
      "Eligibility: SNU Members",
    ],
    columns: [...BASE_COLUMNS, {key: "bh", label: "BH"}, {key: "sb", label: "S-B"}],
    rows: [
        { rank: "1",  name: "서명교", pts: 6,   bh: 17.5, sb: 17.5,  w: 6, d: 0, l: 0 },
        { rank: "2",  name: "김관수", pts: 4.5, bh: 14.5, sb: 11.25, w: 4, d: 1, l: 1 },
        { rank: "3",  name: "양지원", pts: 3.5, bh: 22.5, sb: 10.25, w: 3, d: 1, l: 2 },
        { rank: "4",  name: "황윤서", pts: 3.5, bh: 19,   sb: 8.75,  w: 3, d: 1, l: 2 },
        { rank: "5",  name: "박주언", pts: 3.5, bh: 18.5, sb: 8.75,  w: 3, d: 1, l: 2 },
        { rank: "6",  name: "이재언", pts: 3.5, bh: 17.5, sb: 10.25, w: 3, d: 1, l: 2 },
        { rank: "7",  name: "김상휘", pts: 3.5, bh: 15.5, sb: 7.25,  w: 3, d: 1, l: 2 },
        { rank: "8",  name: "배성빈", pts: 3,   bh: 18,   sb: 6,     w: 3, d: 0, l: 3 },
        { rank: "9",  name: "김지훈", pts: 2.5, bh: 23.5, sb: 8.75,  w: 2, d: 1, l: 3 },
        { rank: "10", name: "정민기", pts: 2.5, bh: 17.5, sb: 6.25,  w: 2, d: 1, l: 3 },
        { rank: "11", name: "박민준", pts: 2.5, bh: 16,   sb: 5.75,  w: 2, d: 1, l: 3 },
        { rank: "12", name: "유수민", pts: 2.5, bh: 15,   sb: 4.75,  w: 2, d: 1, l: 3 },
        { rank: "13", name: "이현우", pts: 2,   bh: 17.5, sb: 4.5,   w: 2, d: 0, l: 4 },
        { rank: "14", name: "박승윤", pts: 2,   bh: 17,   sb: 5,     w: 2, d: 0, l: 4 },
        { rank: "15", name: "한찬희", pts: 1.5, bh: 21,   sb: 5.25,  w: 1, d: 1, l: 4 },
        { rank: "16", name: "김가영", pts: 1.5, bh: 17.5, sb: 3.75,  w: 1, d: 1, l: 4 },
    ]
  },
  {
    id: "2nd-rapid-u1500",
    year: 2026,
    title: "2nd Rapid Tournament [U1500]",
    detail: [
      "Date: Sep. 19, 2026",
      "Venue: SNU",
      "Format: 6-Round Swiss",
      "Time Control: 10+5",
      "Rating Cap: U1500 Online",
      "Eligibility: SNU Members",
    ],
    columns: [...BASE_COLUMNS, {key: "bh", label: "BH"}, {key: "sb", label: "S-B"}],
    rows: [
        { rank: "1",  name: "정윤석", pts: 4.5, bh: 18.5, sb: 12.5,  w: 4, d: 1, l: 1 },
        { rank: "2",  name: "이원준", pts: 4,   bh: 20,   sb: 12.5,  w: 4, d: 0, l: 2 },
        { rank: "3",  name: "한예준", pts: 4,   bh: 18.5, sb: 10.75, w: 3, d: 2, l: 1 },
        { rank: "4",  name: "김효종", pts: 4,   bh: 17,   sb: 10.5,  w: 3, d: 2, l: 1 },
        { rank: "5",  name: "정하연", pts: 3.5, bh: 15.5, sb: 8,     w: 3, d: 1, l: 2 },
        { rank: "6",  name: "손지강", pts: 3,   bh: 19.5, sb: 7,     w: 2, d: 2, l: 2 },
        { rank: "7",  name: "임현우", pts: 2,   bh: 20,   sb: 6.5,   w: 1, d: 2, l: 3 },
        { rank: "8",  name: "구창휴", pts: 2,   bh: 17,   sb: 3.75,  w: 1, d: 2, l: 3 },
        { rank: "9",  name: "박정혁", pts: 2,   bh: 15.5, sb: 4,     w: 2, d: 0, l: 4 },
        { rank: "10", name: "문성진", pts: 1,   bh: 18.5, sb: 2,     w: 1, d: 0, l: 5 },
    ]
  },
];

/* ---------- 스타일 ---------- */

const BG = "bg-[#0e1320]"; // 고정 셀에도 같은 배경색 필요
const SELECT = `rounded-md border border-white/15 ${BG} px-3 py-2 font-sans text-base text-slate-200 [color-scheme:dark] sm:text-sm`;
const TH = "border-b border-white/70 py-2 font-semibold text-white";
const TD = "py-4";
const STICKY_RANK = `sticky left-0 z-10 w-12 min-w-12 ${BG}`;
const STICKY_NAME = `sticky left-12 z-10 w-full px-3 text-left ${BG}`;

/* ---------- 페이지 ---------- */

export default function Page() {
  const [selectedId, setSelectedId] = useState(TOURNAMENTS[0].id);

  const current =
    TOURNAMENTS.find((t) => t.id === selectedId) ?? TOURNAMENTS[0];
  const years = Array.from(new Set(TOURNAMENTS.map((t) => t.year)));
  const sameYear = TOURNAMENTS.filter((t) => t.year === current.year);

  const changeYear = (year: number) => {
    const first = TOURNAMENTS.find((t) => t.year === year);
    if (first) setSelectedId(first.id);
  };

  return (
    <main className={`${serif.className} min-h-dvh ${BG} text-slate-200`}>
      <div className="mx-auto max-w-xl px-4 py-8">
        <header className="mb-8 text-center">
          <h1 className="text-3xl text-white">Tournament Results</h1>          
        </header>

        <div className="mb-6 flex gap-2">
          <select
            aria-label="연도"
            className={SELECT}
            value={current.year}
            onChange={(e) => changeYear(Number(e.target.value))}
          >
            {years.map((year) => (
              <option key={year} value={year}>
                {year}
              </option>
            ))}
          </select>
          <select
            aria-label="대회명"
            className={`${SELECT} min-w-0 flex-1`}
            value={current.id}
            onChange={(e) => setSelectedId(e.target.value)}
          >
            {sameYear.map((t) => (
              <option key={t.id} value={t.id}>
                {t.title}
              </option>
            ))}
          </select>
        </div>

        {current.detail && (
          <ul className="mb-6 flex flex-wrap justify-center gap-2 font-sans text-sm text-slate-300">
            {current.detail.map((item) => (
              <li key={item} className="rounded-lg border border-white/15 px-3 py-1.5">
                {item}
              </li>
            ))}
          </ul>
        )}

        {/* key: 대회를 바꾸면 가로 스크롤 위치 초기화 */}
        <div key={current.id} className="overflow-x-auto">
          <table className="w-full border-separate border-spacing-0 whitespace-nowrap tabular-nums">
            <thead>
              <tr className="text-lg">
                <th className={`${TH} ${STICKY_RANK} text-left`}>#</th>
                <th className={`${TH} ${STICKY_NAME}`}>Name</th>
                {current.columns.map((col) => (
                  <th key={col.key} className={`${TH} min-w-16 px-3 text-right`}>
                    {col.label}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {current.rows.map((row, i) => (
                <tr key={i}>
                  <td className={`${TD} ${STICKY_RANK}`}>{row.rank}</td>
                  <td className={`${TD} ${STICKY_NAME}`}>
                    <div className="max-w-32 truncate sm:max-w-60">
                      {row.name}
                    </div>
                  </td>
                  {current.columns.map((col) => (
                    <td key={col.key} className={`${TD} px-3 text-right`}>
                      {row[col.key] ?? "-"}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </main>
  );
}