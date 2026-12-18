import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import History from "@/components/History";
import Profile from "@/components/Profile";
import Projects from "@/components/Projects";

export default function Home() {
  return (
    <>
      <div className="stage">
        <Header />
        <Hero />
      </div>
      <main>
        <Profile />
        <History />
        <Projects />
      </main>
      <Footer />
    </>
  );
}
