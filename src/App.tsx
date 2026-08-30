import SkyCanvas from "@/components/SkyCanvas";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Events from "@/components/Events";
import Register from "@/components/Register";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import Login from "@/pages/Login";
import Admin from "@/pages/Admin";
import useHashRoute from "@/hooks/useHashRoute";

export default function App() {
  const route = useHashRoute();

  return (
    <div className="relative min-h-screen bg-void">
      {/* ---------------- layered ambient background ---------------- */}
      <div aria-hidden className="bg-stack bg-horizon" />
      <div aria-hidden className="bg-stack bg-grid" />
      <SkyCanvas />
      <div aria-hidden className="bg-stack bg-scan" />

      {/* ---------------- routes ---------------- */}
      {route === "login" ? (
        <Login />
      ) : route === "admin" ? (
        <Admin />
      ) : (
        <div className="relative">
          <Navbar />
          <main className="relative z-10">
            <Hero />
            <About />
            <Events />
            <Register />
            <Contact />
          </main>
          <Footer />
        </div>
      )}
    </div>
  );
}
