"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MapPin, Music, ChevronRight, Play, Disc } from "lucide-react";
import styles from "./IndiaMap.module.css";

const regions = [
    {
        id: "punjab",
        name: "Punjab",
        color: "#00ffff",
        gradient: "linear-gradient(135deg, #0a2a2a 0%, #001a1a 100%)",
        artists: ["Sidhu Moosewala", "Bohemia", "Ikka", "Honey Singh"],
        sound: "Punjabi G-Funk",
        desc: "The OG Territory. Punjabi rap dominated the commercial era with G-Funk influences.",
        tracks: ["So High", "Kali Denali", "Brown Rang"]
    },
    {
        id: "delhi",
        name: "Delhi NCR",
        color: "#ff003c",
        gradient: "linear-gradient(135deg, #2a0a0a 0%, #1a0000 100%)",
        artists: ["Seedhe Maut", "Raftaar", "Kr$na", "Prabh Deep", "Muhfaad", "Fotty Seven"],
        sound: "Lyrical Boom Bap",
        desc: "The capital of lyrical aggression. Complex rhymes and political commentary.",
        tracks: ["Nanchaku", "Sheikh Chilli", "Saza-E-Maut"]
    },
    {
        id: "mumbai",
        name: "Mumbai",
        color: "#c4ff0d",
        gradient: "linear-gradient(135deg, #1a2a0a 0%, #0a1a00 100%)",
        artists: ["Divine", "Naezy", "Emiway", "MC Altaf"],
        sound: "Gully Rap",
        desc: "The birthplace of 'Gully Rap'. Raw, unfiltered stories from the streets.",
        tracks: ["Mere Gully Mein", "Machayenge", "Kaam 25"]
    },
    {
        id: "pune",
        name: "Pune",
        color: "#7000ff",
        gradient: "linear-gradient(135deg, #1a0a2a 0%, #0a001a 100%)",
        artists: ["MC Stan", "Sambata"],
        sound: "Trap / New Wave",
        desc: "Home of the 'Tadipaar' sound. Mumble rap and trap beats.",
        tracks: ["Tadipaar", "Basti Ka Hasti", "Insaan"]
    },
    {
        id: "south",
        name: "South India",
        color: "#ffaa00",
        gradient: "linear-gradient(135deg, #2a1a0a 0%, #1a0a00 100%)",
        artists: ["Brodha V", "Hanumankind", "Arivu"],
        sound: "Technical / Multilingual",
        desc: "Technical flows blending English with Tamil, Kannada & Malayalam.",
        tracks: ["Aathma Raama", "Enjoy Enjaami", "Big Dawgs"]
    },
    {
        id: "pakistan",
        name: "Pakistan",
        color: "#00ff88",
        gradient: "linear-gradient(135deg, #0a2a1a 0%, #001a0a 100%)",
        artists: ["Young Stunners", "Talha Anjum", "Chen-K"],
        sound: "Urdu Poetry",
        desc: "Cross-border influence with Urdu-heavy flows and poetic wordplay.",
        tracks: ["Gumaan", "Afsanay", "Why Not Meri Jaan"]
    }
];

export default function IndiaMap() {
    const [activeRegion, setActiveRegion] = useState(null);

    return (
        <div className={styles.container}>
            <AnimatePresence mode="wait">
                {!activeRegion ? (
                    <motion.div
                        key="grid"
                        className={styles.gridView}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                    >


                        <div className={styles.grid}>
                            {regions.map((region, i) => (
                                <motion.button
                                    key={region.id}
                                    className={styles.card}
                                    onClick={() => setActiveRegion(region)}
                                    initial={{ opacity: 0, y: 30 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: i * 0.08 }}
                                    whileHover={{ scale: 1.02, y: -5 }}
                                    style={{ '--glow-color': region.color }}
                                >
                                    <div className={styles.cardGlow} />
                                    <div className={styles.cardInner}>
                                        <div className={styles.cardTop}>
                                            <span className={styles.soundTag} style={{ color: region.color }}>
                                                <Disc size={12} /> {region.sound}
                                            </span>
                                        </div>
                                        <h2 className={styles.cardTitle}>{region.name}</h2>
                                        <p className={styles.cardArtists}>
                                            {region.artists.slice(0, 3).join(' • ')}
                                        </p>
                                        <div className={styles.cardAction} style={{ color: region.color }}>
                                            Explore <ChevronRight size={16} />
                                        </div>
                                    </div>
                                </motion.button>
                            ))}
                        </div>
                    </motion.div>
                ) : (
                    <motion.div
                        key="detail"
                        className={styles.detailView}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        style={{ background: activeRegion.gradient }}
                    >
                        <div className={styles.detailGlow} style={{ background: activeRegion.color }} />

                        <button className={styles.backBtn} onClick={() => setActiveRegion(null)}>
                            ← Back to Regions
                        </button>

                        <div className={styles.detailContent}>
                            <div className={styles.detailHeader}>
                                <motion.div
                                    className={styles.regionIcon}
                                    style={{ background: activeRegion.color }}
                                    initial={{ scale: 0 }}
                                    animate={{ scale: 1 }}
                                    transition={{ type: "spring" }}
                                >
                                    <MapPin size={32} color="#000" />
                                </motion.div>
                                <div>
                                    <motion.h1
                                        className={styles.detailTitle}
                                        style={{ color: activeRegion.color }}
                                        initial={{ opacity: 0, x: -20 }}
                                        animate={{ opacity: 1, x: 0 }}
                                    >
                                        {activeRegion.name}
                                    </motion.h1>
                                    <p className={styles.detailSound}>{activeRegion.sound}</p>
                                </div>
                            </div>

                            <motion.p
                                className={styles.detailDesc}
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.1 }}
                            >
                                {activeRegion.desc}
                            </motion.p>

                            <motion.div
                                className={styles.section}
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.2 }}
                            >
                                <h3><Music size={18} /> Key Artists</h3>
                                <div className={styles.artistList}>
                                    {activeRegion.artists.map((artist, i) => (
                                        <motion.div
                                            key={artist}
                                            className={styles.artistItem}
                                            initial={{ opacity: 0, x: -10 }}
                                            animate={{ opacity: 1, x: 0 }}
                                            transition={{ delay: 0.3 + (i * 0.05) }}
                                            style={{ borderColor: activeRegion.color }}
                                        >
                                            {artist}
                                        </motion.div>
                                    ))}
                                </div>
                            </motion.div>

                            <motion.div
                                className={styles.section}
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.4 }}
                            >
                                <h3><Play size={18} /> Essential Tracks</h3>
                                <div className={styles.trackList}>
                                    {activeRegion.tracks.map((track, i) => (
                                        <motion.div
                                            key={track}
                                            className={styles.trackItem}
                                            initial={{ opacity: 0 }}
                                            animate={{ opacity: 1 }}
                                            transition={{ delay: 0.5 + (i * 0.1) }}
                                        >
                                            <span className={styles.trackNum}>{String(i + 1).padStart(2, '0')}</span>
                                            {track}
                                        </motion.div>
                                    ))}
                                </div>
                            </motion.div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}
