import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import Showcase from "@/components/Showcase";

export default function Home() {
  return (
    <div className="min-h-screen bg-surface text-ink">
      <Navbar />
      <Showcase />
      <Footer />
    </div>
  );
}
