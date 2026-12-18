import Image from "next/image";

type Project = {
  title: string;
  description: string;
  technologies: string[];
  githubUrl?: string;
  cover: string;
};

const projects: Project[] = [
  {
    title: "ビル管理システム",
    description:
      "大阪大学との共同研究にて、Next.js × Supabase で構築したビル管理システム。ビルに搭載されたセンサ情報をもとにビル内の異常やセンサの故障を検知",
    technologies: [
      "Next.js",
      "PostgreSQL",
      "Typescript/HTML/CSS",
      "AWS",
      "Bedrock",
    ],
    cover: "/images/building.jpg",
  },
  {
    title: "不動産の分析システム",
    description:
      "Angular × Supabase で構築した不動産の分析システム。東京の不動産データをもとに、価格推移や物件の特徴を分析するシステム",
    technologies: ["Angular", "PostgreSQL", "Typescript/HTML/CSS", "AWS", "S3"],
    cover: "/images/chart.jpg",
  },
  /* 好きなだけ追加可能 */
];

export default function Projects() {
  return (
    <section id="projects" className="section wrap">
      <h2>Projects</h2>
      <p className="lead">
        これまでに取り組んだ主な Web アプリケーション開発プロジェクトです。
      </p>
      <div className="projects">
        {projects.map((p) => (
          <article key={p.title}>
            <div className="cover">
              <Image
                src={p.cover}
                alt=""
                fill
                sizes="(max-width: 767px) 100vw, 50vw"
              />
            </div>
            <h3>{p.title}</h3>
            <p>{p.description}</p>
            <p className="tech">{p.technologies.join(", ")}</p>
            {p.githubUrl && <a href={p.githubUrl}>GitHub リポジトリを見る</a>}
          </article>
        ))}
      </div>
    </section>
  );
}
