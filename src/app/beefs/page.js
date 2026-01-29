import Navbar from "@/components/Navbar";
import BeefTimeline from "@/components/BeefTimeline";

export default function BeefsPage() {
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
                    HALL OF <span style={{ color: 'var(--danger)' }}>BEEF</span>
                </h1>
                <p style={{
                    textAlign: 'center',
                    color: '#888',
                    maxWidth: '600px',
                    margin: '0 auto 4rem auto'
                }}>
                    Every diss track, every reply, every controversy.
                    Analyze the battles that shaped the scene.
                </p>

                <BeefTimeline />
            </div>
        </main>
    );
}
