"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, X, Clock, Music, Flame } from "lucide-react";
import { useRouter } from "next/navigation";
import styles from "./SearchOverlay.module.css";

const searchData = [
    { type: 'artist', title: 'Bohemia', link: '/history' },
    { type: 'artist', title: 'Divine', link: '/artists' },
    { type: 'artist', title: 'Start Journey', link: '/history' },
    { type: 'artist', title: 'Emiway Bantai', link: '/artists' },
    { type: 'artist', title: 'Kr$na', link: '/artists' },
    { type: 'artist', title: 'Seedhe Maut', link: '/artists' },
    { type: 'artist', title: 'MC Stan', link: '/artists' },
    { type: 'artist', title: 'Raftaar', link: '/artists' },
    { type: 'artist', title: 'King', link: '/artists' },
    { type: 'beef', title: 'Emiway vs Raftaar', link: '/beefs' },
    { type: 'beef', title: 'Kr$na vs Emiway', link: '/beefs' },
    { type: 'history', title: 'Orkut Era (2005)', link: '/history' },
    { type: 'history', title: 'The Pioneers (2000s)', link: '/history' },
    { type: 'history', title: 'Gully Gang Rise (2015)', link: '/history' },
    { type: 'history', title: 'Viral Era (2018)', link: '/history' },
];

export default function SearchOverlay({ isOpen, onClose }) {
    const [query, setQuery] = useState("");
    const inputRef = useRef(null);
    const router = useRouter();

    // Focus input on open
    useEffect(() => {
        if (isOpen && inputRef.current) {
            inputRef.current.focus();
        }
    }, [isOpen]);

    // Handle Cmd+K
    useEffect(() => {
        const handleKeyDown = (e) => {
            if ((e.metaKey || e.ctrlKey) && e.key === "k") {
                e.preventDefault();
                onClose(); // Toggle mechanism handled by parent usually, but this acts as close if open
            }
            if (e.key === "Escape") {
                onClose();
            }
        };
        window.addEventListener("keydown", handleKeyDown);
        return () => window.removeEventListener("keydown", handleKeyDown);
    }, [onClose]);

    const filteredResults = searchData.filter(item =>
        item.title.toLowerCase().includes(query.toLowerCase())
    );

    const handleNavigate = (link) => {
        router.push(link);
        onClose();
    };

    if (!isOpen) return null;

    return (
        <AnimatePresence>
            <motion.div
                className={styles.overlay}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={onClose}
            >
                <motion.div
                    className={styles.searchBox}
                    initial={{ scale: 0.9, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.9, opacity: 0 }}
                    onClick={(e) => e.stopPropagation()}
                >
                    <div className={styles.inputWrapper}>
                        <Search className={styles.searchIcon} size={24} />
                        <input
                            ref={inputRef}
                            type="text"
                            placeholder="Search artists, beefs, eras..."
                            className={styles.input}
                            value={query}
                            onChange={(e) => setQuery(e.target.value)}
                        />
                        <button onClick={onClose} className={styles.closeBtn}><X size={20} /></button>
                    </div>

                    <div className={styles.results}>
                        {filteredResults.length === 0 ? (
                            <div className={styles.noResults}>No legendary items found.</div>
                        ) : (
                            filteredResults.map((result, idx) => (
                                <div
                                    key={idx}
                                    className={styles.resultItem}
                                    onClick={() => handleNavigate(result.link)}
                                >
                                    <span className={styles.iconWrapper}>
                                        {result.type === 'artist' && <Music size={16} />}
                                        {result.type === 'beef' && <Flame size={16} />}
                                        {result.type === 'history' && <Clock size={16} />}
                                    </span>
                                    <span className={styles.resultText}>{result.title}</span>
                                    <span className={styles.typeBadge}>{result.type}</span>
                                </div>
                            ))
                        )}
                    </div>

                    <div className={styles.footer}>
                        <span>Protip: Ask "Who is the GOAT?" (Just kidding)</span>
                        <span className={styles.shortcut}>ESC to close</span>
                    </div>
                </motion.div>
            </motion.div>
        </AnimatePresence>
    );
}
