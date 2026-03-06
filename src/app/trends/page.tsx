import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

interface TrendArticle {
    id: string;
    title: string;
    excerpt: string;
    date: string;
    tag: string;
    readTime: string;
}

const articles: TrendArticle[] = [
    {
        id: '1',
        title: 'OpenAI Releases o3-mini with Reasoning Capabilities',
        excerpt: 'The new o3-mini model punches above its weight, offering GPT-4 tier reasoning at a fraction of the cost, completely disrupting the API market.',
        date: 'February 24, 2026',
        tag: 'Release',
        readTime: '4 min read'
    },
    {
        id: '2',
        title: 'Gemini 2.0 Flash is Now the Fastest Model on the Leaderboard',
        excerpt: 'Google\'s newest edge model hits an unprecedented 175 tokens per second while maintaining a massive 1M token context window.',
        date: 'February 15, 2026',
        tag: 'Benchmarks',
        readTime: '3 min read'
    },
    {
        id: '3',
        title: 'The Rise of "Blended Price" Metrics',
        excerpt: 'Why comparing input and output pricing separately is no longer enough for enterprise applications evaluating LLM costs.',
        date: 'February 02, 2026',
        tag: 'Analysis',
        readTime: '6 min read'
    },
    {
        id: '4',
        title: 'DeepSeek-R1 Opens Sources Reasoning Models',
        excerpt: 'The competitive landscape shifts as high-quality thinking and reasoning capabilities become available as open weights for everyone.',
        date: 'January 28, 2026',
        tag: 'Open Source',
        readTime: '5 min read'
    },
    {
        id: '5',
        title: 'Llama 4: What to Expect from Meta\'s Next Generation',
        excerpt: 'Rumors and early leaks suggest true multimodal understanding and native tool use built directly into the base weights.',
        date: 'January 10, 2026',
        tag: 'Rumors',
        readTime: '4 min read'
    },
    {
        id: '6',
        title: 'How Context Windows Actually Affect Latency',
        excerpt: 'An in-depth look at KV cache architecture and how sending 200k tokens to an API naturally impacts Time-To-First-Token.',
        date: 'January 05, 2026',
        tag: 'Deep Dive',
        readTime: '8 min read'
    }
];

export default function TrendsPage() {
    return (
        <>
            <Navbar />
            <main className="main-content">
                <div className="container" style={{ padding: '3rem 0', minHeight: '80vh' }}>
                    <h1 className="hero-title" style={{ marginBottom: '0.5rem' }}>AI Trends & Insights</h1>
                    <p className="hero-subtitle" style={{ marginBottom: '2.5rem' }}>
                        The latest news, deep-dives, and updates from the world of frontier AI models.
                    </p>

                    <div className="trends-grid">
                        {articles.map(article => (
                            <article key={article.id} className="trend-card glass-panel">
                                <div className="trend-image-placeholder">
                                    <span className="trend-category">{article.tag}</span>
                                </div>
                                <div className="trend-content">
                                    <div className="trend-meta">
                                        <span className="trend-date">{article.date}</span>
                                        <span className="trend-read-time">{article.readTime}</span>
                                    </div>
                                    <h2 className="trend-title">{article.title}</h2>
                                    <p className="trend-excerpt">{article.excerpt}</p>
                                    <a href="#" className="read-more">Read Full Article <span className="arrow">→</span></a>
                                </div>
                            </article>
                        ))}
                    </div>
                </div>

                <style>{`
          .trends-grid {
            display: grid;
            grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
            gap: 2rem;
          }
          .trend-card {
            display: flex;
            flex-direction: column;
            overflow: hidden;
            border-radius: var(--radius-lg);
            border: 1px solid var(--border-color);
            transition: transform 0.2s ease, box-shadow 0.2s ease;
          }
          .trend-card:hover {
            transform: translateY(-4px);
            box-shadow: 0 12px 24px rgba(0,0,0,0.05);
          }
          .trend-image-placeholder {
            height: 180px;
            background: linear-gradient(135deg, rgba(0,0,0,0.02), rgba(0,0,0,0.05));
            position: relative;
            border-bottom: 1px solid var(--border-color);
          }
          .trend-category {
            position: absolute;
            top: 1rem;
            left: 1rem;
            background: var(--bg-surface);
            color: var(--text-primary);
            padding: 4px 12px;
            font-size: 0.7rem;
            font-weight: 700;
            text-transform: uppercase;
            letter-spacing: 0.05em;
            border-radius: var(--radius-full);
            border: 1px solid var(--border-color);
            box-shadow: 0 4px 10px rgba(0,0,0,0.05);
          }
          .trend-content {
            padding: 1.5rem;
            display: flex;
            flex-direction: column;
            flex: 1;
          }
          .trend-meta {
            display: flex;
            justify-content: space-between;
            font-size: 0.75rem;
            color: var(--text-muted);
            margin-bottom: 0.75rem;
            font-weight: 500;
          }
          .trend-title {
            font-size: 1.15rem;
            font-weight: 800;
            line-height: 1.4;
            color: var(--text-primary);
            margin-bottom: 0.75rem;
          }
          .trend-excerpt {
            font-size: 0.9rem;
            color: var(--text-secondary);
            line-height: 1.6;
            margin-bottom: 1.5rem;
            flex: 1;
          }
          .read-more {
            display: inline-flex;
            align-items: center;
            gap: 0.5rem;
            font-size: 0.85rem;
            font-weight: 600;
            color: var(--accent-primary);
            text-decoration: none;
            transition: gap 0.2s;
          }
          .read-more:hover {
            gap: 0.75rem;
          }
        `}</style>
            </main>
            <Footer />
        </>
    );
}
