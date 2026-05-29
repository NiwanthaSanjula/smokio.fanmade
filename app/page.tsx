import About from "@/components/About";
import Hero from "@/components/Hero";
import Tracks from "@/components/Tracks";
import Shows from "@/components/Shows";
import Gallery from "@/components/Gallery";
import Contact from "@/components/Contact";


export default function Home() {
  return (
    <div
      className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black"
    >
      <Hero />
      <About />
      <Tracks />
      <Shows />
      <Gallery />
      <Contact />
    </div>
  );
}
