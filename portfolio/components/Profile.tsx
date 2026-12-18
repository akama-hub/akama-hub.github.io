const skills = [
  {
    title: "AI/ML Development",
    lines: ["Python, PyTorch による機械学習モデルの開発"],
  },
  {
    title: "Web Development",
    lines: [
      "Next.js / Angular によるフロントエンド開発",
      "Firebase / Supabase を利用した BaaS 統合",
    ],
  },
  {
    title: "Systems Development",
    lines: ["C による組み込みソフトウェア開発", "C# によるゲーム開発"],
  },
];

export default function Profile() {
  return (
    <section id="profile" className="section wrap profile">
      <h2>Profile</h2>
      <div>
        <p className="lead">
          ソフトウェアエンジニアの akama-hub です。本業では Python を使用した AI
          開発に従事し、副業では Angular や Next.js を用いた Web
          システム開発を行っています。
        </p>
        <dl className="skills">
          {skills.map(({ title, lines }) => (
            <div key={title}>
              <dt>{title}</dt>
              {lines.map((line) => (
                <dd key={line}>{line}</dd>
              ))}
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
