import Header from "../components/Header";
import Footer from "../components/Footer";
import Hero from "../components/Hero";
import Testimonials from "../components/Testimonials";
import Features from "../components/Features";
import RecentProjects from "../components/RecentProjects";
import CTABar from "../components/CTABar";
export default function Home() {
  return (
    <main className="min-h-screen">
      <Header />
      <Hero />
      <Features />
      <RecentProjects />
      <Testimonials />
      <CTABar />
      <Footer />
    </main>
  );
}
