import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import Services from '@/components/Services';
import BeforeAfterSlider from '@/components/BeforeAfterSlider';
import CaseStudies from '@/components/CaseStudies';
import ConsultationWizard from '@/components/ConsultationWizard';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <main className="bg-[#0d1f15] text-stone-100 overflow-x-hidden">
      <Navbar />
      <Hero />
      <Services />
      <BeforeAfterSlider />
      <CaseStudies />
      <ConsultationWizard />
      <Footer />
    </main>
  );
}
