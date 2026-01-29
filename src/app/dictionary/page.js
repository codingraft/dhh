import Navbar from "@/components/Navbar";
import SlangDictionary from "@/components/SlangDictionary";

export default function DictionaryPage() {
    return (
        <main style={{ minHeight: '100vh', paddingBottom: '4rem' }}>
            <Navbar />

            <div className="container" style={{ paddingTop: '160px' }}>
                <h1 className="neon-text" style={{
                    fontSize: '3rem',
                    textAlign: 'center',
                    marginBottom: '1rem',
                    fontWeight: 800
                }}>
                    DHH <span style={{ color: 'var(--primary)' }}>DICTIONARY</span>
                </h1>
                <p style={{
                    textAlign: 'center',
                    color: '#888',
                    maxWidth: '600px',
                    margin: '0 auto 4rem auto'
                }}>
                    Decode the language of the streets. From 'Bantai' to 'Katta', learn the slang.
                </p>

                <SlangDictionary />
            </div>
        </main>
    );
}
