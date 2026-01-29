import Navbar from "@/components/Navbar";
import ArtistCard from "@/components/ArtistCard";
import styles from "./page.module.css";

const artists = [
    // OGs / Pioneers
    { name: "Bohemia", role: "The Pioneer", location: "Punjab / California", image: "/artists/bohemia.jpg" },
    { name: "Yo Yo Honey Singh", role: "Commercial King", location: "Delhi", image: "/artists/yoyo.jpg" },

    // Kalamkaar
    { name: "Raftaar", role: "The King", location: "Delhi (Kalamkaar)", image: "/artists/raftaar.jpg" },
    { name: "Kr$na", role: "Lyrical God", location: "Gurgaon (Kalamkaar)", image: "/artists/krsna.jpg" },
    { name: "Ikka", role: "OG Rapper", location: "Delhi (Kalamkaar)", image: "/artists/ikka.jpg" },
    { name: "Muhfaad", role: "Street Lyricist", location: "Delhi", image: "/artists/muhfaad.jpg" },
    { name: "Sikander Kahlon", role: "Rap Maharaja", location: "Punjab", image: "/artists/sikander.jpg" },

    // Gully Gang / Mumbai
    { name: "Divine", role: "The OG", location: "Mumbai (Gully Gang)", image: "/artists/divine.jpg" },
    { name: "Naezy", role: "The Aafat", location: "Mumbai", image: "/artists/naezy.jpg" },
    { name: "MC Altaf", role: "Gully Gang", location: "Mumbai (Dharavi)", image: "https://placehold.co/400x600/111/00ffff?text=MC+Altaf" },

    // Independent / Bantai Records
    { name: "Emiway Bantai", role: "Independent King", location: "Mumbai (Bantai)", image: "/artists/emiway.jpg" },

    // Seedhe Maut / Azadi
    { name: "Seedhe Maut", role: "Lyrical Duo", location: "Delhi (Azadi)", image: "/artists/seedhe-maut.jpg" },
    { name: "Prabh Deep", role: "Conscious Artist", location: "Delhi (Azadi)", image: "https://placehold.co/400x600/111/00ffff?text=Prabh+Deep" },

    // New School
    { name: "MC Stan", role: "New Wave", location: "Pune", image: "https://placehold.co/400x600/111/ff003c?text=MC+Stan" },
    { name: "King", role: "Melodic", location: "Delhi", image: "https://placehold.co/400x600/111/ffaa00?text=King" },
    { name: "Fotty Seven", role: "Haryanvi Hustle", location: "Haryana", image: "https://placehold.co/400x600/111/c4ff0d?text=Fotty+Seven" },

    // Underground / Technical
    { name: "EPR (Iyer)", role: "Technical MC", location: "Delhi", image: "https://placehold.co/400x600/111/7000ff?text=EPR" },
    { name: "Bella (MZee)", role: "Hustle Winner", location: "Delhi", image: "https://placehold.co/400x600/111/00ffff?text=Bella" },

    // South
    { name: "Brodha V", role: "South Legend", location: "Bangalore", image: "https://placehold.co/400x600/111/ff6600?text=Brodha+V" },
    { name: "Hanumankind", role: "Global Sound", location: "Bangalore", image: "/artists/hanumankind.jpg" },

    // Others
    { name: "Dino James", role: "Storyteller", location: "Mumbai", image: "https://placehold.co/400x600/111/ffaa00?text=Dino+James" },
    { name: "Badshah", role: "Pop Rap", location: "Delhi", image: "/artists/badshah.jpg" },
    { name: "Young Stunners", role: "Pakistan", location: "Karachi", image: "https://placehold.co/400x600/111/00ffff?text=Young+Stunners" },
    { name: "Talha Anjum", role: "Lyrical Pakistan", location: "Karachi", image: "https://placehold.co/400x600/111/7000ff?text=Talha+Anjum" },
];

export default function ArtistsPage() {
    return (
        <main style={{ minHeight: '100vh', paddingBottom: '4rem' }}>
            <Navbar />

            <div className="container" style={{ paddingTop: '120px' }}>
                <h1 className="neon-text" style={{
                    fontSize: '4rem',
                    textAlign: 'center',
                    marginBottom: '1rem',
                    fontWeight: 900,
                    letterSpacing: '-0.02em'
                }}>
                    THE <span style={{ color: 'var(--primary)' }}>ICONS</span>
                </h1>
                <p style={{
                    textAlign: 'center',
                    color: '#888',
                    maxWidth: '600px',
                    margin: '0 auto 4rem auto'
                }}>
                    {artists.length} artists shaping Desi Hip Hop across the nation
                </p>

                <div className={styles.grid}>
                    {artists.map((artist, index) => (
                        <ArtistCard key={index} artist={artist} />
                    ))}
                </div>
            </div>
        </main>
    );
}
