import Navbar from "./components/layout/Navbar";
import Hero from "./components/sections/Hero";

export default function App() {
  return (
    <>
      <Navbar />
      <main className="pt-20">
        <Hero />
        {/* About, Projects, Contact sections can be added next */}
      </main>
    </>
  );
}