import type { CSSProperties } from "react";

/* 200 × 200 のマス目に描いたロゴの文字。1 文字が階段の 1 段に乗る */
const A =
  "M0 200 70 0H130L200 200H147L135 162H65L53 200ZM79 120H121L100 54Z";
const K = "M8 0H58V76L128 0H192L108 90 196 200H132L75 126 58 144V200H8Z";
const M = "M4 200V0H58L100 84 142 0H196V200H148V88L112 158H88L52 88V200Z";

const letters = [A, K, A, M, A];

export default function Hero() {
  return (
    <section className="hero">
      <h1 className="wrap">
        Step by Step,
        <br />
        Shape Tomorrow.
      </h1>
      <div className="stairs" role="img" aria-label="Akama">
        {letters.map((d, i) => (
          <div
            key={i}
            className="stair"
            style={{ "--i": i } as CSSProperties}
          >
            <svg viewBox="0 0 200 200" aria-hidden>
              <path d={d} fillRule="evenodd" />
            </svg>
            <div className="riser" />
          </div>
        ))}
      </div>
    </section>
  );
}
