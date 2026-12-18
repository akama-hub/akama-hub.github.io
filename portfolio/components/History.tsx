import type { CSSProperties, ReactNode } from "react";

type Entry = {
  from: [year: number, month: number];
  to?: [year: number, month: number]; // 省略すると「現在」
  title: string;
  detail: ReactNode;
};

/* 新しい順。帯の位置と長さは期間から自動で決まる */
const entries: Entry[] = [
  { from: [2024, 9], title: "株式会社 pluszero", detail: "AI 開発エンジニア" },
  {
    from: [2023, 8],
    title: "Akama System",
    detail: "Web アプリケーション開発",
  },
  {
    from: [2023, 4],
    to: [2024, 8],
    title: "Panasonic 株式会社",
    detail: "組み込みソフトウェア開発",
  },
  {
    from: [2021, 4],
    to: [2023, 3],
    title: "大阪大学大学院 情報科学研究科（修士）",
    detail: (
      <>
        情報ネットワーク学専攻。&ldquo;Deep Reinforcement Learning Model Design
        and Transmission for Network Delay Compensation in 3D Online Shooting
        Game&rdquo; の題で、
        <a href="https://ccnc2023.ieee-ccnc.org/detailed-program">
          IEEE Consumer Communications & Networking Conference
        </a>
        にて発表
      </>
    ),
  },
  {
    from: [2017, 4],
    to: [2021, 3],
    title: "大阪大学 工学部（学士）",
    detail: "電子情報工学科",
  },
];

const monthIndex = ([y, m]: [number, number]) => y * 12 + m - 1;
const label = ([y, m]: [number, number]) => `${y}/${m}`;

export default function History() {
  const now = new Date();
  const start = Math.min(...entries.map((e) => monthIndex(e.from)));
  const end = now.getFullYear() * 12 + now.getMonth() + 1;
  const percent = (months: number) => `${(months / (end - start)) * 100}%`;

  return (
    <section id="history" className="section wrap">
      <h2>History</h2>
      <ol className="history" reversed>
        {entries.map((e) => {
          const from = monthIndex(e.from);
          const to = e.to ? monthIndex(e.to) + 1 : end;
          const style = {
            "--from": percent(from - start),
            "--span": percent(to - from),
          } as CSSProperties;
          return (
            <li key={e.title} style={style}>
              <div className={e.to ? "bar" : "bar bar-now"} aria-hidden />
              <div className="entry">
                <p className="period">
                  {label(e.from)} – {e.to ? label(e.to) : "現在"}
                </p>
                <h3>{e.title}</h3>
                <p>{e.detail}</p>
              </div>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
