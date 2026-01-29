"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { TrendingUp, Clock } from "lucide-react";
import styles from "./BeefTimeline.module.css";

const beefs = [
    {
        id: "emiway-raftaar",
        title: "Emiway vs Raftaar",
        year: "2018",
        participants: ["Emiway Bantai", "Raftaar"],
        status: "Resolved",
        winner: "Emiway (Public Opinion)",
        summary: "The beef that brought DHH to the mainstream. Started over comments about independent artists.",
        events: [
            { type: "Interview", date: "Oct 2018", artist: "Raftaar", title: "The Comment", description: "Raftaar says Emiway won't earn money staying independent.", stats: "Trigger" },
            { type: "Track", date: "Oct 2018", artist: "Emiway", title: "Samajh Mein Aaya Kya?", description: "Emiway's viral response proving independence works.", stats: "150M+ Views" },
            { type: "Track", date: "Oct 2018", artist: "Raftaar", title: "Sheikh Chilli", description: "Raftaar's technical lyrical response.", stats: "50M+ Views" },
            { type: "Track", date: "Nov 2018", artist: "Emiway", title: "Giraftaar", description: "The final diss that ended the beef.", stats: "100M+ Views" }
        ]
    },
    {
        id: "krsna-emiway",
        title: "Kr$na vs Emiway",
        year: "2020-2023",
        participants: ["Kr$na", "Emiway Bantai"],
        status: "Cold War",
        winner: "Kr$na (Bars) / Emiway (Views)",
        summary: "The most technical beef in DHH history. Over 15+ diss tracks exchanged.",
        events: [
            { type: "Track", date: "2020", artist: "Kr$na", title: "Seedha Makeover", description: "Subliminal shots at Emiway and others.", stats: "Viral" },
            { type: "Track", date: "2022", artist: "Kr$na", title: "Lil Bunty", description: "Direct attack mocking Emiway's past.", stats: "50M+ Views" },
            { type: "Track", date: "2022", artist: "Emiway", title: "Chusamba", description: "Emiway's aggressive, explicit response.", stats: "80M+ Views" },
            { type: "Track", date: "2022", artist: "Kr$na", title: "Machayenge 4", description: "Considered one of the best diss tracks ever.", stats: "Legendary" },
            { type: "Track", date: "2022", artist: "Emiway", title: "Kr$ Sign", description: "Personal attacks on Kr$na's family.", stats: "Controversial" },
            { type: "Track", date: "2023", artist: "Kr$na", title: "MAKASAM", description: "Technical masterpiece with layered bars.", stats: "Classic" }
        ]
    },
    {
        id: "muhfaad-krsna",
        title: "Muhfaad vs Kr$na",
        year: "2019-2020",
        participants: ["Muhfaad", "Kr$na"],
        status: "Resolved",
        winner: "Kr$na",
        summary: "Battle between two Delhi lyricists. Started from BCD Cypher tensions.",
        events: [
            { type: "Track", date: "2019", artist: "Muhfaad", title: "Ek Minute", description: "Muhfaad starts the beef with subliminals.", stats: "Trending" },
            { type: "Track", date: "2019", artist: "Kr$na", title: "Untitled", description: "Kr$na responds with wordplay.", stats: "Technical" },
            { type: "Track", date: "2020", artist: "Muhfaad", title: "Malum Hai Na", description: "More aggressive disses.", stats: "Viral" },
            { type: "Track", date: "2020", artist: "Kr$na", title: "Langar", description: "Brutal bars that ended the beef.", stats: "Classic" }
        ]
    },
    {
        id: "sikander-chen",
        title: "Sikander Kahlon vs Chen K",
        year: "2019",
        participants: ["Sikander Kahlon", "Chen-K"],
        status: "Resolved",
        winner: "Sikander Kahlon",
        summary: "India vs Pakistan battle. Sikander defending DHH against Chen-K's claims.",
        events: [
            { type: "Track", date: "2019", artist: "Chen-K", title: "Khauf", description: "Chen-K disses Indian rappers.", stats: "Pakistan Viral" },
            { type: "Track", date: "2019", artist: "Sikander", title: "Warning Shots", description: "Sikander's brutal response.", stats: "Trending" },
            { type: "Track", date: "2019", artist: "Chen-K", title: "No Cap", description: "Response from Pakistan.", stats: "-" },
            { type: "Track", date: "2019", artist: "Sikander", title: "Grave Digger", description: "Final nail in the coffin.", stats: "Classic" }
        ]
    },
    {
        id: "divine-naezy",
        title: "Divine vs Naezy",
        year: "2021-2022",
        participants: ["Divine", "Naezy"],
        status: "Cold",
        winner: "None (Silent Beef)",
        summary: "The 'Mere Gully Mein' duo split. Subliminal shots and Gully Boy movie tensions.",
        events: [
            { type: "Statement", date: "2021", artist: "Naezy", title: "Label Issues", description: "Naezy claims he wasn't credited properly.", stats: "-" },
            { type: "Track", date: "2021", artist: "Divine", title: "Chal Bombay", description: "Subliminal references to the split.", stats: "Trending" },
            { type: "Statement", date: "2022", artist: "Naezy", title: "Interview", description: "Naezy opens up about the fallout.", stats: "-" }
        ]
    },
    {
        id: "raftaar-honey",
        title: "Raftaar vs Honey Singh",
        year: "2012-Present",
        participants: ["Raftaar", "Yo Yo Honey Singh"],
        status: "Long-term Rivalry",
        winner: "Cultural Split",
        summary: "The Mafia Mundeer split. Raftaar left and the two have been rivals since.",
        events: [
            { type: "Event", date: "2012", artist: "Raftaar", title: "Leaving Mafia Mundeer", description: "Raftaar leaves Honey Singh's collective.", stats: "Origin" },
            { type: "Track", date: "2013", artist: "Raftaar", title: "Swag Mera Desi", description: "Raftaar's breakout solo.", stats: "Viral" },
            { type: "Statement", date: "2018", artist: "Honey", title: "Interview", description: "Honey takes shots at ex-members.", stats: "-" }
        ]
    }
];

export default function BeefTimeline() {
    const [selectedBeef, setSelectedBeef] = useState(beefs[0]);
    const [votes, setVotes] = useState({ p1: 45, p2: 55 });
    const [hasVoted, setHasVoted] = useState(false);



    const handleVote = (player) => {
        if (hasVoted) return;
        setVotes(prev => ({ ...prev, [player]: prev[player] + 1 }));
        setHasVoted(true);
    };

    const totalVotes = votes.p1 + votes.p2;
    const p1Percent = Math.round((votes.p1 / totalVotes) * 100);
    const p2Percent = Math.round((votes.p2 / totalVotes) * 100);

    return (
        <div className={styles.container}>
            {/* Beef Selector */}
            <div className={styles.selector}>
                {beefs.map((beef) => (
                    <button
                        key={beef.id}
                        className={`${styles.selectBtn} ${selectedBeef.id === beef.id ? styles.active : ''}`}
                        onClick={() => { setSelectedBeef(beef); setHasVoted(false); setVotes({ p1: 45, p2: 55 }); }}
                    >
                        <span className={styles.beefName}>{beef.title}</span>
                        <span className={styles.beefYear}>{beef.year}</span>
                    </button>
                ))}
            </div>

            {/* Battle Visualization */}
            <AnimatePresence mode="wait">
                <motion.div
                    key={selectedBeef.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ duration: 0.3 }}
                    className={styles.battleField}
                >
                    <div className={styles.header}>
                        <div className={styles.participants}>
                            <div className={styles.participant}>
                                <span className={styles.name}>{selectedBeef.participants[0]}</span>
                            </div>
                            <div className={styles.vsContainer}>
                                <span className={styles.vs}>VS</span>
                                <span className={styles.status} data-status={selectedBeef.status.toLowerCase().replace(/ /g, '-')}>
                                    {selectedBeef.status}
                                </span>
                            </div>
                            <div className={styles.participant}>
                                <span className={styles.name}>{selectedBeef.participants[1]}</span>
                            </div>
                        </div>

                        <p className={styles.summary}>{selectedBeef.summary}</p>
                        <p className={styles.winner}><strong>Winner:</strong> {selectedBeef.winner}</p>


                    </div>

                    <h3 className={styles.timelineTitle}><Clock size={18} /> Timeline</h3>
                    <div className={styles.timeline}>
                        {selectedBeef.events.map((event, index) => (
                            <motion.div
                                key={index}
                                className={`${styles.event} ${event.artist === selectedBeef.participants[0] ? styles.left : styles.right}`}
                                initial={{ opacity: 0, x: event.artist === selectedBeef.participants[0] ? -50 : 50 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: index * 0.1 }}
                            >
                                <div className={styles.eventCard}>
                                    <div className={styles.eventMeta}>
                                        <span className={styles.eventType}>{event.type}</span>
                                        <span className={styles.eventDate}>{event.date}</span>
                                    </div>
                                    <h4 className={styles.eventTitle}>{event.title}</h4>
                                    <p className={styles.eventArtist}>by {event.artist}</p>
                                    <p className={styles.eventDesc}>{event.description}</p>
                                    {event.stats && event.stats !== "-" && (
                                        <div className={styles.eventStats}>
                                            <TrendingUp size={14} /> {event.stats}
                                        </div>
                                    )}
                                </div>
                            </motion.div>
                        ))}
                    </div>

                    {/* Poll UI */}
                    <div className={styles.pollContainer}>
                        <h4 className={styles.pollTitle}>Who Won?</h4>
                        <div className={styles.pollBar}>
                            <motion.div className={styles.p1Bar} animate={{ width: `${p1Percent}%` }}>
                                {p1Percent}%
                            </motion.div>
                            <motion.div className={styles.p2Bar} animate={{ width: `${p2Percent}%` }}>
                                {p2Percent}%
                            </motion.div>
                        </div>
                        <div className={styles.voteBtns}>
                            <button className={styles.voteBtn} disabled={hasVoted} onClick={() => handleVote('p1')}>
                                {selectedBeef.participants[0].split(' ')[0]}
                            </button>
                            <button className={`${styles.voteBtn} ${styles.voteRed}`} disabled={hasVoted} onClick={() => handleVote('p2')}>
                                {selectedBeef.participants[1].split(' ')[0]}
                            </button>
                        </div>
                    </div>
                </motion.div>
            </AnimatePresence>
        </div>
    );
}
