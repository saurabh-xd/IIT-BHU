import AboutSection from "@/components/about";
import CoursesSection from "@/components/courses";

import FeesSection from "@/components/fees";

import Footer from "@/components/layout/footer";
import GallerySection from "@/components/gallery";
import Hero from "@/components/hero";
import Highlights from "@/components/highlights";
import Navbar from "@/components/layout/navbar";
import PlacementsSection from "@/components/placements";

export default function Page() {
  return (
    <div className="min-h-screen bg-slate-50  text-slate-900 selection:bg-blue-100">
     

      <main className="flex flex-col gap-16 pb-16 md:gap-24 md:pb-24">
        
          <Hero />
       

        <Highlights />
        <AboutSection />
        <CoursesSection />
        <FeesSection />
        <PlacementsSection />
        <GallerySection />
      </main>

     
    </div>
  );
}
