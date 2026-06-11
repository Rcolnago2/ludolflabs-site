import { BackgroundVisual } from "./components/BackgroundVisual";
import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { FooterInfo } from "./components/FooterInfo";

export default function App() {
  return (
    <div className="relative min-h-screen w-full flex flex-col justify-between bg-white text-brand-black font-sans antialiased selection:bg-brand-navy selection:text-white overflow-hidden">
      <BackgroundVisual />
      <Navbar />
      <Hero />
      <FooterInfo />
    </div>
  );
}
