import Link from "next/link"
import styles from "./page.module.css"

export default function Page() {
  return (
    <main className={styles.main}>
      {/* <div className="bg-blue-500 text-white p-8 rounded-xl">
        Tailwind v4 작동 중!
      </div> */}
      <h1 className={styles.title}>ChessClub</h1>
      <p className={styles.description}>
        서울대&nbsp;&nbsp;중앙동아리&nbsp;&nbsp;체스클럽
      </p>

      <div className="md:w-[70%] lg:w-[50%] mx-auto grid grid-cols-1 mt-4 py-4 gap-4 rounded-lg 
        justify-items-center items-center">
        <Link href="/hall-of-fame" className={styles.card}>
          <h2>Hall of Fame</h2>
          <p>명예의 전당</p>
        </Link>

        <Link href="/head-to-head" className={styles.card}>
          <h2>Head-to-Head</h2>
          <p>상대 전적</p>
        </Link>

        <Link href="/ratings" className={styles.card}>
          <h2>Ratings</h2>
          <p>레이팅</p>
        </Link>

        <Link href="/tournaments" className={styles.card}>
          <h2>Tournaments</h2>
          <p>대회 결과</p>
        </Link>
      </div>
    </main>
  )
}