import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { PastProjects } from "@/components/PastProjects";
import { Hobbies, Projects } from "@/components/Projects";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Projects />
        <PastProjects />
        <Hobbies />
      </main>
      <Footer />
    </>
  );
}
