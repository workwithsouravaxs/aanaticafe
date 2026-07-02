import Hero from "@/components/Hero";
import WhyAanati from "@/components/WhyAanati";
import SignatureExperience from "@/components/SignatureExperience";
import CompleteMenu from "@/components/CompleteMenu";
import BestSellers from "@/components/BestSellers";
import Gallery from "@/components/Gallery";
import Reviews from "@/components/Reviews";
import VisitCafe from "@/components/VisitCafe";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="bg-walnut/5 min-h-screen w-full">
      <main className="max-w-md mx-auto bg-warm-offwhite shadow-2xl relative border-l border-r border-walnut/10 min-h-screen">
        {/* Experience Sections */}
        <Hero />
        <WhyAanati />
        <SignatureExperience />
        <CompleteMenu />
        <BestSellers />
        <Gallery />
        <Reviews />
        <VisitCafe />
        <Footer />
      </main>
    </div>
  );
}

