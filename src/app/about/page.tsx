import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import FAQ from '@/components/FAQ';
import KeyDefinitions from '@/components/KeyDefinitions';

export default function AboutPage() {
    return (
        <>
            <Navbar />
            <main className="main-content">
                <div className="container" style={{ padding: '3rem 0', maxWidth: '800px' }}>

                    <h1 className="hero-title" style={{ marginBottom: '1.5rem' }}>Methodology & About</h1>

                    <div className="about-content glass-panel">
                        <section className="about-section">
                            <h2>How We Evaluate Models</h2>
                            <p>
                                At CompareAI, we believe that choosing the right LLM shouldn’t require a PhD in Machine Learning.
                                Our platform aggregates standardized evaluations across multiple axes including Intelligence, Speed, and Price.
                            </p>
                            <p>
                                We do not conduct our own proprietary evaluations. We aggregate data from trusted, open sources such as the
                                LMSYS Chatbot Arena, MMLU, HumanEval, and live API benchmarks provided by ArtificialAnalysis and others.
                            </p>
                        </section>

                        <section className="about-section">
                            <h2>The Quality Score</h2>
                            <p>
                                Our "Quality Score" is a blended, normalized metric on a scale from 0 to 100. It is heavily weighted towards
                                real-world human preference (Elo ratings) and general knowledge reasoning tasks.
                            </p>
                            <ul>
                                <li><strong>50%</strong> - LMSYS Chatbot Arena Elo (normalized)</li>
                                <li><strong>30%</strong> - MMLU / GPQA Diamond</li>
                                <li><strong>20%</strong> - HumanEval (Coding) & MATH</li>
                            </ul>
                        </section>

                        <section className="about-section">
                            <h2>Calculating Blended Price</h2>
                            <p>
                                To create a single metric for the "Price" axis on our scatter charts, we use a <strong>Blended Token Price</strong>.
                            </p>
                            <p>
                                Because Output tokens are generally more expensive to generate than Input tokens are to process, but conversational
                                workloads usually involve far more Input tokens (context) than Output tokens (generation), we standardise on a 3:1 ratio.
                            </p>
                            <div className="callout">
                                <code>Blended Price = (Input Price × 3 + Output Price × 1) ÷ 4</code>
                            </div>
                        </section>
                    </div>

                    <div style={{ marginTop: '3rem' }}>
                        <KeyDefinitions />
                    </div>

                    <div style={{ marginTop: '1rem' }}>
                        <FAQ />
                    </div>

                </div>

                <style>{`
          .about-content {
            padding: 2.5rem;
            border-radius: var(--radius-lg);
            border: 1px solid var(--border-color);
          }
          .about-section {
            margin-bottom: 2.5rem;
          }
          .about-section:last-child {
            margin-bottom: 0;
          }
          .about-section h2 {
            font-size: 1.25rem;
            font-weight: 700;
            color: var(--text-primary);
            margin-bottom: 1rem;
            border-bottom: 1px solid var(--border-color);
            padding-bottom: 0.5rem;
          }
          .about-section p {
            font-size: 0.95rem;
            line-height: 1.7;
            color: var(--text-secondary);
            margin-bottom: 1rem;
          }
          .about-section ul {
            padding-left: 1.5rem;
            margin-bottom: 1rem;
          }
          .about-section li {
            font-size: 0.95rem;
            line-height: 1.7;
            color: var(--text-secondary);
            margin-bottom: 0.5rem;
          }
          .callout {
            background: var(--bg-body);
            padding: 1rem;
            border-radius: var(--radius-md);
            border-left: 4px solid var(--accent-primary);
            font-family: monospace;
            font-size: 0.9rem;
            color: var(--text-primary);
          }
        `}</style>
            </main>
            <Footer />
        </>
    );
}
