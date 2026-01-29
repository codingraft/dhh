import Navbar from "@/components/Navbar";
import HistoryTimeline from "@/components/HistoryTimeline";

export default function HistoryPage() {
    return (
        <main style={{ minHeight: '100vh', paddingBottom: '4rem' }}>
            <Navbar />

            <div className="container" style={{ paddingTop: '120px' }}>
                <h1 className="neon-text" style={{
                    fontSize: '3rem',
                    textAlign: 'center',
                    marginBottom: '1rem',
                    fontWeight: 800
                }}>
                    DHH <span style={{ color: 'var(--primary)' }}>EVOLUTION</span>
                </h1>
                <p style={{
                    textAlign: 'center',
                    color: '#888',
                    maxWidth: '600px',
                    margin: '0 auto 4rem auto'
                }}>
                    Witness the rise of a genre that gave a voice to the streets.
                </p>

                <HistoryTimeline />
            </div>
        </main>
    );
}
