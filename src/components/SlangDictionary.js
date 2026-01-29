"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search } from "lucide-react";
import styles from "./SlangDictionary.module.css";

const slangTerms = [
    {
        word: "Machayenge",
        type: "Verb / Exclamation",
        pronunciation: "/mɑː-chɑː-yen-gay/",
        definition: "To rock it, destroy it, or have a blast. Popularized by Emiway Bantai to signify huge success or a wild party mood.",
        example: "Aaj raat hum bohot machayenge! (We will rock tonight!)",
        color: "#ffaa00"
    },
    {
        word: "Aafat",
        type: "Adjective",
        pronunciation: "/ɑː-fət/",
        definition: "Destructive, dangerously good, or chaotic. Originally a negative word for 'disaster', claimed by Naezy to mean 'fire' or 'exceptional'.",
        example: "Yeh beat ekdum aafat hai bro! (This beat is absolute fire bro!)",
        color: "#ff003c"
    },
    {
        word: "Katta",
        type: "Noun",
        pronunciation: "/kət-tɑː/",
        definition: "A country-made pistol. Frequently referenced in Delhi/NCR rap to signify danger, street violence, or power.",
        example: "Gadi mein katta, jeb mein cash. (Gun in the car, cash in the pocket.)",
        color: "#c4ff0d"
    },
    {
        word: "Shot",
        type: "Noun",
        pronunciation: "/shɒt/",
        definition: "A problem, fight, or a plan gone wrong. Commonly used in Mumbai slang.",
        example: "Waha mat jaa, shot ho jayega. (Don't go there, it'll be a problem.)",
        color: "#00ffff"
    },
    {
        word: "Bantai",
        type: "Noun",
        pronunciation: "/bən-tɑːi/",
        definition: "Brother, friend, or homie. The definitive Mumbai street term for addressing someone.",
        example: "Kya bolte bantai? (What's up brother?)",
        color: "#ffaa00"
    },
    {
        word: "Diss",
        type: "Noun / Verb",
        pronunciation: "/dɪs/",
        definition: "A track created to insult or disrespect another artist. Short for 'disrespect'. The fuel of most hip-hop beefs.",
        example: "Kr$na ka naya diss track suna kya? (Did you hear Kr$na's new diss track?)",
        color: "#ff003c"
    },
    {
        word: "Bars",
        type: "Noun",
        pronunciation: "/bɑːrz/",
        definition: "Lines of lyrics, typically referencing high technical skill, wordplay, or metaphors. Not just any lyrics, but 'heavy' lyrics.",
        example: "Uske bars sar ke upar se gaye. (His bars went over my head.)",
        color: "#7000ff"
    },
    {
        word: "Flow",
        type: "Noun",
        pronunciation: "/floʊ/",
        definition: "The rhythmic pattern and speed at which a rapper delivers their lyrics over a beat.",
        example: "Seedhe Maut ka flow unmatched hai. (Seedhe Maut's flow is unmatched.)",
        color: "#00ff88"
    },
    {
        word: "Zone",
        type: "Noun",
        pronunciation: "/zoʊn/",
        definition: "A state of mind or specific vibe. Often used to describe an artist's current mental or creative space.",
        example: "Main abhi alag zone mein hoon. (I'm in a different zone right now.)",
        color: "#c4ff0d"
    },
    {
        word: "Hard",
        type: "Adjective",
        pronunciation: "/hɑːrd/",
        definition: "Excellent, tough, or impressive. The highest compliment for a beat or a verse.",
        example: "Boht hard! (Very hard/awesome!)",
        color: "#ffaa00"
    },
    {
        word: "Topi",
        type: "Noun",
        pronunciation: "/tō-pē/",
        definition: "A fraud or someone who is faking it. Also used to imply fooling someone.",
        example: "Topi pehna raha hai mujhe. (He's playing/fooling me.)",
        color: "#ff003c"
    },
    {
        word: "Scene",
        type: "Noun",
        pronunciation: "/sēn/",
        definition: "The entire Hip-Hop community and ecosystem. 'Scene change' implies a shift in power or trend.",
        example: "Pura scene change kar diya. (Changed the whole scene.)",
        color: "#00ffff"
    }
];

export default function SlangDictionary() {
    const [query, setQuery] = useState("");

    const filtered = slangTerms.filter(term =>
        term.word.toLowerCase().includes(query.toLowerCase()) ||
        term.definition.toLowerCase().includes(query.toLowerCase())
    );

    return (
        <div className={styles.container}>
            <input
                type="text"
                placeholder="Search for a word (e.g. 'Aafat')..."
                className={styles.searchBar}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
            />

            <motion.div layout className={styles.grid}>
                <AnimatePresence>
                    {filtered.map((term) => (
                        <motion.div
                            layout
                            key={term.word}
                            className={styles.card}
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.9 }}
                            whileHover={{ y: -5 }}
                            style={{ '--accent-color': term.color }}
                        >
                            <div className={styles.word}>
                                {term.word}
                                <span className={styles.type}>{term.type}</span>
                            </div>
                            <div className={styles.pronunciation}>{term.pronunciation}</div>
                            <p className={styles.definition}>{term.definition}</p>
                            <div className={styles.example}>
                                <span className={styles.exampleLabel}>Usage</span>
                                <span className={styles.exampleText}>"{term.example}"</span>
                            </div>
                        </motion.div>
                    ))}
                </AnimatePresence>

                {filtered.length === 0 && (
                    <div className={styles.noResults}>
                        No slang found matching "{query}". Try "Katta" or "Bantai".
                    </div>
                )}
            </motion.div>
        </div>
    );
}
