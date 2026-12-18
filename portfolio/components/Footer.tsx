export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap">
        <a
          className="github"
          href="https://github.com/akama-hub"
          target="_blank"
          rel="noopener noreferrer"
        >
          GitHub プロフィールを見る
        </a>
        <p>© {new Date().getFullYear()} Akama System. All rights reserved.</p>
      </div>
    </footer>
  );
}
