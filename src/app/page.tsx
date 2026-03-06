import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import Highlights from '@/components/Highlights';
import ScatterChart from '@/components/ScatterChart';
import ModelTable from '@/components/ModelTable';
import KeyDefinitions from '@/components/KeyDefinitions';
import FAQ from '@/components/FAQ';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Highlights />
        <ScatterChart />
        <ModelTable />
        <KeyDefinitions />
        <FAQ />
      </main>
      <Footer />
    </>
  );
}
