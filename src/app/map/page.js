import Navbar from "@/components/Navbar";
import IndiaMap from "@/components/IndiaMap";

export default function MapPage() {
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
                    REGIONAL <span style={{ color: 'var(--primary)' }}>SOUNDS</span>
                </h1>
                <p style={{
                    textAlign: 'center',
                    color: '#888',
                    maxWidth: '600px',
                    margin: '0 auto 4rem auto'
                }}>
                    Explore the unique sounds and styles across India&apos;s hip-hop landscape
                </p>

                <IndiaMap />
            </div>
        </main>
    );
}
