'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { SiInstagram, SiKakaotalk } from 'react-icons/si';
import { FiMenu, FiX } from 'react-icons/fi';
import Image from "next/image"

export default function Navbar() {
  const [open, setOpen] = useState(false);

  // ESC로 닫기
  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, []);

  return (
    <>
      <nav className="border-b border-gray-300 px-4 py-1 md:py-3 relative z-50">
        <div className="text-white grid grid-cols-[20%_1fr_20%] items-center px-0">
          {/* 로고 */}
          <div className="grid grid-cols-[90%_1fr]">
            <Link href="/" className="flex flex-row justify-start md:active:brightness-50 transition-all duration-200 cursor-pointer
              active:brightness-50 p-0">
              <Image 
              src="/image/svg_logo.svg"
              alt="ChessClub Logo"
              width={16}
              height={20}
              className="rounded-sm mr-[0.4rem]"
              ></Image>
              <div className="flex items-center bg-transparent leading-0 text-center font-semibold font-noto text-[1.1rem]">
                ChessClub
              </div>
            </Link>

            <div>{}</div>
          </div>

          {/* 데스크탑 메뉴 */}
          <div className="invisible lg:visible lg:flex justify-center gap-4 lg:gap-8 font-normal font-notoSerif transition-all duration-300">
            <Link href="/hall-of-fame" className="hidden lg:inline-block lg:hover:brightness-50">Hall of Fame</Link>
            <Link href="/head-to-head" className="hidden lg:inline-block lg:hover:brightness-50">Head-to-Head</Link>
            <Link href="/ratings" className="hidden lg:inline-block lg:hover:brightness-50">Ratings</Link>
            <Link href="/tournaments" className="inline-block lg:hover:brightness-50">Tournaments</Link>
          </div>

          {/* 데스크탑 소셜 아이콘 */}
          <div className="flex flex-row justify-end gap-4 mr-2">
            <a href="https://www.instagram.com/chessclubsnu/"
                target="_blank"
                rel="noreferrer" 
                aria-label="Instagram"
                style={{ color: "#E1306C" }}
                className="hidden lg:flex flex-row lg:hover:brightness-50 transition-all duration-200 cursor-pointer">
              <SiInstagram size={26} />
            </a>
            <a href="http://pf.kakao.com/_bsqzX/chat"
                target="_blank"
                rel="noreferrer" 
                aria-label="카톡채널" 
                style={{ color: "#FEE500", backgroundColor: "#3C1E1E", 
                    borderRadius: "4px", padding: "2px" }} 
                className="hidden lg:flex flex-row lg:hover:brightness-50 transition-all duration-200 cursor-pointer">
              <SiKakaotalk size={22} />
            </a>

            {/* 모바일 햄버거 버튼 */}
            <button
              className="lg:hidden relative w-10 h-10 flex items-center justify-end cursor-pointer"
              onClick={() => setOpen(!open)}
            >
              <span
                className={`absolute transition-all duration-200 ${
                  open ? 'rotate-45' : '-translate-y-2'
                } w-6 h-0.5 bg-white`}
              />
              <span
                className={`absolute transition-all duration-200 ${
                  open ? 'opacity-0' : ''
                } w-6 h-0.5 bg-white`}
              />
              <span
                className={`absolute transition-all duration-200 ${
                  open ? '-rotate-45' : 'translate-y-2'
                } w-6 h-0.5 bg-white`}
              />
            </button>
          </div>
        </div>
      </nav>

      {/* 배경 dim */}
      <div
        className={`fixed inset-0 bg-black/40 transition-opacity duration-300 z-40 ${
          open ? 'opacity-100 visible' : 'opacity-0 invisible'
        }`}
        onClick={() => setOpen(false)}
      />

      {/* 슬라이드 메뉴 */}
      <div
        className={`fixed top-0 right-0 h-full w-64 bg-black z-50 shadow-lg
        transform transition-transform duration-300
        ${open ? 'translate-x-0' : 'translate-x-full'}`}
      >
        <div className="p-5 flex flex-col gap-6 font-medium">

          {/* 닫기 버튼 */}
          <button
            className="text-white self-end text-2xl cursor-pointer"
            onClick={() => setOpen(false)}
          >
            <FiX />
          </button>

          <Link href="/" onClick={() => setOpen(false)} className="text-white active:text-gray-500 font-notoSerif">
            Home
          </Link>
          <Link href="/hall-of-fame" onClick={() => setOpen(false)} className="text-white active:text-gray-500 font-notoSerif">
            Hall of Fame
          </Link>
          <Link href="/head-to-head" onClick={() => setOpen(false)} className="text-white active:text-gray-500 font-notoSerif">
            Head-to-Head
          </Link>
          <Link href="/ratings" onClick={() => setOpen(false)} className="text-white active:text-gray-500 font-notoSerif">
            Ratings
          </Link>
          <Link href="/tournaments" onClick={() => setOpen(false)} className="text-white active:text-gray-500 font-notoSerif">
            Tournaments
          </Link>

          <div className="flex gap-4 mt-4">
            <a href="https://www.instagram.com/chessclubsnu/"
                target="_blank"
                rel="noreferrer" 
                aria-label="Instagram"
                className="transition-all duration-300 active:brightness-50"
                style={{ color: "#E1306C", display: "flex" }}>
              <SiInstagram size={26} />
            </a>
            <a href="http://pf.kakao.com/_bsqzX/chat"
                target="_blank"
                rel="noreferrer" 
                aria-label="카톡채널" 
                className="transition-all duration-300 active:brightness-50"
                style={{ color: "#FEE500", display: "flex", backgroundColor: "#3C1E1E", 
                    borderRadius: "4px", padding: "2px" }} >
              <SiKakaotalk size={22} />
            </a>
          </div>
        </div>
      </div>
    </>
  );
}