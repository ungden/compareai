import ScatterChart from '@/components/ScatterChart';
import ContextChart from '@/components/ContextChart';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export default function ModelsOverview() {
    return (
        <>
            <Navbar />
            <main className="main-content">
                <div className="container" style={{ paddingTop: '2rem', paddingBottom: '1rem' }}>
                    <h1 className="hero-title">Models Overview</h1>
                    <p className="hero-subtitle" style={{ marginBottom: '2rem' }}>
                        Visual analysis of intelligence, pricing, and context windows across frontier AI models.
                    </p>
                </div>

                {/* Full width scatter chart using existing component */}
                <div className="container" style={{ marginBottom: '2rem' }}>
                    <ScatterChart />
                </div>

                {/* Context Window bar chart */}
                <div className="container">
                    <ContextChart />
                </div>
            </main>
            <Footer />
        </>
    );
}
