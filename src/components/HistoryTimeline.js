"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef, useState } from "react";
import styles from "./HistoryTimeline.module.css";
import Modal from "./Modal";

const historyData = [
    {
        year: "2005",
        title: "The Orkut Era",
        artist: "Text Battle Leagues",
        description: "Before YouTube fame, DHH lived on Orkut communities like 'Insignia' and 'D-Soldierz'. Artists battled with text, honing their rhyme schemes and multi-syllabics.",
        fullDescription: "This is the lost history of DHH. Long before video streaming, the foundation was built on text-based battle leagues on Orkut. Communities like 'Insignia Rap Combat' were the training grounds for rap battles. Artists would type out verses, and judges would score them on 'multis', 'punchlines', and 'personals'. It was a pure, non-commercial era where skill was the only currency.",
        image: "https://placehold.co/800x600/111/4285F4?text=Orkut+Era",
        color: "#4285F4",
        videos: [
            { title: "Orkut Revolution", url: "https://www.youtube.com/watch?v=VIDEO_ID" }
        ]
    },
    {
        year: "2008",
        title: "The Pioneers",
        artist: "Bohemia",
        description: "The dawn of Desi Hip Hop. Bohemia introduces Punjabi Rap to the world, laying the foundation for a genre that would explode decades later.",
        fullDescription: "Before the flashing lights and viral hits, there was Bohemia. He didn't just rap; he created a vocabulary for Desi Hip Hop. His album 'Pesa Nasha Pyar' is the holy grail that inspired an entire generation including Raftaar, Honey Singh, and Badshah to pick up the mic. He brought the west coast G-Funk vibe and blended it seamlessly with Punjabi poetry, creating a sound that was raw, authentic, and completely new.",
        image: "https://placehold.co/800x600/111/c4ff0d?text=Bohemia",
        color: "#c4ff0d",
        videos: [
            { title: "Kali Denali", url: "https://www.youtube.com/watch?v=VIDEO_ID" },
            { title: "Ek Tera Pyar", url: "https://www.youtube.com/watch?v=VIDEO_ID" }
        ]
    },
    {
        year: "2011",
        title: "Mainstream Explosion",
        artist: "Mafia Mundeer",
        description: "Yo Yo Honey Singh, Raftaar, Badshah, and Ikka dominate the commercial charts. Hip Hop becomes the sound of Bollywood parties.",
        fullDescription: "The Mafia Mundeer era was characterized by gloss, glamour, and chart-topping hits. This collective brought Hip Hop to every Indian household. While criticized for being 'commercial', there is no denying that they trained the Indian ear to listen to rap verses. Tracks like 'Dope Shope' and 'Angreji Beat' became anthems, making Honey Singh a household name.",
        image: "https://placehold.co/800x600/111/ff003c?text=Mafia+Mundeer",
        color: "#ff003c",
        videos: [
            { title: "Dope Shope", url: "https://www.youtube.com/watch?v=VIDEO_ID" },
            { title: "Gabru", url: "https://www.youtube.com/watch?v=VIDEO_ID" }
        ]
    },
    {
        year: "2015",
        title: "Gully Gang Rise",
        artist: "Divine & Naezy",
        description: "'Mere Gully Mein' changes everything. The focus shifts from parties to the streets. Authentic storytelling takes center stage.",
        fullDescription: "The tides turned with 'Mere Gully Mein'. Divine and Naezy showed that you don't need expensive cars or girls to make a hit; you need a story. This was the birth of 'Gully Rap', a raw, unfiltered look at life in the slums of Mumbai. It forced the industry to look away from Punjab and towards the streets of Bombay, eventually inspiring the movie 'Gully Boy'.",
        image: "https://placehold.co/800x600/111/7000ff?text=Gully+Boy",
        color: "#7000ff",
        videos: [
            { title: "Mere Gully Mein", url: "https://www.youtube.com/watch?v=VIDEO_ID" },
            { title: "Yeh Mera Bombay", url: "https://www.youtube.com/watch?v=VIDEO_ID" }
        ]
    },
    {
        year: "2018",
        title: "The Viral Era",
        artist: "Emiway Bantai",
        description: "Independent hip-hop goes viral. Emiway proves you don't need a label to get 100M views. The 'Machayenge' wave takes over.",
        fullDescription: "Emiway Bantai became the poster child for independent success. With 'Machayenge', he cracked the code of viral marketing, amassing millions of views without a major label backing. His fun, catchy, and relatable style brought in a massive younger audience that wasn't necessarily into the 'hard' street rap.",
        image: "https://placehold.co/800x600/111/ffaa00?text=Viral+Era",
        color: "#ffaa00",
        videos: [
            { title: "Machayenge", url: "https://www.youtube.com/watch?v=VIDEO_ID" },
            { title: "Grind", url: "https://www.youtube.com/watch?v=VIDEO_ID" }
        ]
    },
    {
        year: "2019",
        title: "The Beef Era",
        artist: "Emiway vs Raftaar",
        description: "Diss tracks become the currency of fame. 'Samajh Mein Aaya Kya' breaks the internet, proving the audience is ready for lyrical warfare.",
        fullDescription: "The beef that shook the nation. What started as a misunderstanding about 'independent artists making money' turned into a full-blown lyrical war. Raftaar brought technicalities, Emiway brought raw aggression. The audience learned about 'bars', 'flows', and 'references'. It was an educational moment for DHH fans wrapped in high-octane entertainment.",
        image: "https://placehold.co/800x600/111/00ffff?text=Beef+Era",
        color: "#00ffff",
        videos: [
            { title: "Sheikh Chilli", url: "https://www.youtube.com/watch?v=VIDEO_ID" },
            { title: "Samajh Mein Aaya Kya", url: "https://www.youtube.com/watch?v=VIDEO_ID" }
        ]
    },
    {
        year: "2021",
        title: "Regional Rise",
        artist: "MC Stan, 7Bantaiz",
        description: "Hip Hop spreads beyond Mumbai and Delhi. Pune's tadipaar style, Kashmir's SOS, and the South's lyricism gain national attention.",
        fullDescription: "DHH is no longer just Hindi or Punjabi. MC Stan introduced the 'mumble' and 'trap' sound with a distinct Pune slang (Tadipaar). The South rose up with lyricists who could rap in English and vernacular languages with equal ease. The North East brought their own unique flow. The scene truly became 'Desi' in the broadest sense.",
        image: "https://placehold.co/800x600/111/ff00ff?text=Regional+Rise",
        color: "#ff00ff",
        videos: [
            { title: "Tadipaar", url: "https://www.youtube.com/watch?v=VIDEO_ID" },
            { title: "Snake", url: "https://www.youtube.com/watch?v=VIDEO_ID" }
        ]
    },
    {
        year: "Present",
        title: "Global Domination",
        artist: "Seedhe Maut, Stan, Kr$na",
        description: "DHH goes global. Seedhe Maut redefines lyricism, MC Stan brings trap culture, and Kr$na sets the bar for technical ability.",
        fullDescription: "We are in the golden age. Seedhe Maut (Encore ABJ & Calm) are selling out arenas with complex rhyme schemes. Kr$na is collaborating with international heavyweights. The production quality matches global standards. DHH is not just an Indian genre anymore; it's a global force to be reckoned with.",
        image: "https://placehold.co/800x600/111/ffffff?text=New+Wave",
        color: "#ffffff",
        videos: [
            { title: "Nanchaku", url: "https://www.youtube.com/watch?v=VIDEO_ID" },
            { title: "Prarthana", url: "https://www.youtube.com/watch?v=VIDEO_ID" }
        ]
    }
];

export default function HistoryTimeline() {
    const containerRef = useRef(null);
    const [selectedItem, setSelectedItem] = useState(null);

    const [activeYear, setActiveYear] = useState(0);

    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end end"]
    });

    const scaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

    const scrollToYear = (index) => {
        const items = document.querySelectorAll(`.${styles.item}`);
        if (items[index]) {
            items[index].scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
    };

    return (
        <>
            {/* Year Navigation Rail */}
            <nav className={styles.yearRail}>
                {historyData.map((item, index) => (
                    <button
                        key={index}
                        className={`${styles.railDot} ${activeYear === index ? styles.active : ''}`}
                        onClick={() => scrollToYear(index)}
                        title={item.year}
                    >
                        <span>{item.year}</span>
                    </button>
                ))}
            </nav>

            <div className={styles.timelineContainer} ref={containerRef}>
                <div className={styles.progressBar}>
                    <motion.div style={{ scaleY }} className={styles.progressFill} />
                </div>

                {historyData.map((item, index) => (
                    <TimelineItem
                        key={index}
                        item={item}
                        index={index}
                        onClick={() => setSelectedItem(item)}
                        onActive={() => setActiveYear(index)}
                    />
                ))}
            </div>

            <Modal
                isOpen={!!selectedItem}
                onClose={() => setSelectedItem(null)}
                data={selectedItem}
            />
        </>
    );
}

function TimelineItem({ item, index, onClick, onActive }) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            onViewportEnter={() => onActive(index)}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ margin: "-40% 0px -40% 0px" }}
            className={`${styles.item} ${index % 2 === 0 ? styles.left : styles.right}`}
        >
            <div className={styles.content} onClick={onClick}>
                <span className={styles.year} style={{ color: item.color }}>{item.year}</span>
                <h3 className={styles.title}>{item.title}</h3>
                <h4 className={styles.artist}>Feat. {item.artist}</h4>
                <p className={styles.description}>{item.description}</p>
                <button className={styles.readMore}>Read More &rarr;</button>
            </div>



            <div className={styles.visual} onClick={onClick}>
                <div className={styles.imagePlaceholder} style={{ border: `1px solid ${item.color}` }}>
                    <div className={styles.placeholderText} style={{ color: item.color }}>
                        <span style={{ fontSize: '5rem', fontWeight: 900, lineHeight: 0.9 }}>{item.year}</span>
                        <span style={{ fontSize: '1.2rem', letterSpacing: '0.3em', textTransform: 'uppercase', opacity: 0.8 }}>ERA</span>
                    </div>
                </div>
                <div className={styles.connector} style={{ background: item.color }} />
            </div>
        </motion.div>
    );
}
