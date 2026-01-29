"use client";

import { motion, AnimatePresence } from "framer-motion";
import { X, PlayCircle } from "lucide-react";
import styles from "./Modal.module.css";
import { useEffect } from "react";

export default function Modal({ isOpen, onClose, data }) {
    // Lock body scroll when modal is open
    useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = "hidden";
        } else {
            document.body.style.overflow = "unset";
        }
        return () => { document.body.style.overflow = "unset"; };
    }, [isOpen]);

    if (!isOpen || !data) return null;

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
                    className={styles.modal}
                    initial={{ opacity: 0, y: 100, scale: 0.9 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 100, scale: 0.9 }}
                    onClick={(e) => e.stopPropagation()}
                >
                    <button className={styles.closeBtn} onClick={onClose}>
                        <X size={24} />
                    </button>

                    <div className={styles.header} style={{ backgroundImage: `url(${data.image})` }}>
                        <div className={styles.headerContent}>
                            <span className={styles.year}>{data.year}</span>
                            <h2 className={styles.title}>{data.title}</h2>
                            <p className={styles.artist}>{data.artist}</p>
                        </div>
                    </div>

                    <div className={styles.body}>
                        <p className={styles.description}>{data.fullDescription || data.description}</p>

                        {data.videos && (
                            <div className={styles.videoSection}>
                                <h3 className={styles.sectionTitle}>Key Tracks</h3>
                                <div className={styles.videoGrid}>
                                    {data.videos.map((video, idx) => (
                                        <div key={idx} className={styles.videoCard}>
                                            <div className={styles.thumbnailWrapper}>
                                                {/* In a real app, use an actual thumbnail. Using a gradient placeholder. */}
                                                <div className={styles.thumbnailPlaceholder} />
                                                <PlayCircle className={styles.playIcon} size={40} />
                                                {/* Embed YouTube Iframe on click (simplified for now to just show link structure) */}
                                            </div>
                                            <span className={styles.videoTitle}>{video.title}</span>
                                            <a href={video.url} target="_blank" rel="noreferrer" className={styles.watchLink}>
                                                Watch on YouTube
                                            </a>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}
                    </div>
                </motion.div>
            </motion.div>
        </AnimatePresence>
    );
}
