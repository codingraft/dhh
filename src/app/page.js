"use client";

import styles from "./page.module.css";
import { motion } from "framer-motion";
import { ArrowRight, Flame, Clock, MapPin, BookOpen, Mic2 } from "lucide-react";
import Link from "next/link";
import ThreeScene from "@/components/ThreeScene";

const features = [
    { name: "History", desc: "20+ years of evolution", icon: Clock, href: "/history", color: "#c4ff0d" },
    { name: "Beefs", desc: "Epic battles documented", icon: Flame, href: "/beefs", color: "#ff003c" },
    { name: "Regions", desc: "Sound across the nation", icon: MapPin, href: "/map", color: "#00ffff" },
    { name: "Dictionary", desc: "Slang & Terms", icon: BookOpen, href: "/dictionary", color: "#ffaa00" },
];

const stats = [
    { value: "20+", label: "Years of History" },
    { value: "50+", label: "Artists Documented" },
    { value: "6", label: "Major Beefs" },
    { value: "6", label: "Regional Scenes" },
];

export default function Home() {
    return (
        <main className={styles.main}>
            {/* Hero Section */}
            <section className={styles.hero}>
                <ThreeScene />
                <div className={styles.heroGlow} />
                <div className={styles.heroContent}>
                    <motion.span
                        className={styles.badge}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                    >
                        THE COMPLETE ARCHIVE
                    </motion.span>

                    <motion.h1
                        className={styles.title}
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3, duration: 0.6 }}
                    >
                        DESI<br />
                        <span className={styles.titleAccent}>HIP HOP</span>
                    </motion.h1>

                    <motion.p
                        className={styles.subtitle}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.5 }}
                    >
                        From the streets to the mainstream. Explore the beefs,
                        the legends, and the evolution of a movement.
                    </motion.p>

                    <motion.div
                        className={styles.actions}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.6 }}
                    >
                        <Link href="/history">
                            <button className={styles.primaryBtn}>
                                Start Journey <ArrowRight size={18} />
                            </button>
                        </Link>
                        <Link href="/beefs">
                            <button className={styles.secondaryBtn}>
                                <Flame size={18} /> View Beefs
                            </button>
                        </Link>
                    </motion.div>
                </div>

                <div className={styles.gridOverlay} />
            </section>

            {/* Stats Bar */}
            <section className={styles.statsBar}>
                {stats.map((stat, i) => (
                    <div key={i} className={styles.statItem}>
                        <span className={styles.statValue}>{stat.value}</span>
                        <span className={styles.statLabel}>{stat.label}</span>
                    </div>
                ))}
            </section>

            {/* Features Grid */}
            <section className={styles.features}>
                <div className={styles.featuresInner}>
                    <h2 className={styles.sectionTitle}>Explore the Archive</h2>

                    <div className={styles.featureGrid}>
                        {features.map((feat, i) => (
                            <motion.div
                                key={feat.name}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.2 + i * 0.1 }}
                            >
                                <Link href={feat.href}>
                                    <div className={styles.featureCard} style={{ '--card-color': feat.color }}>
                                        <div className={styles.featureIcon}>
                                            <feat.icon size={28} />
                                        </div>
                                        <h3>{feat.name}</h3>
                                        <p>{feat.desc}</p>
                                        <span className={styles.featureArrow}><ArrowRight size={16} /></span>
                                    </div>
                                </Link>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className={styles.cta}>
                <div className={styles.ctaInner}>
                    <Mic2 size={48} className={styles.ctaIcon} />
                    <h2>Ready to dive deep?</h2>
                    <p>Explore 20 years of Desi Hip Hop history, beefs, and culture.</p>
                    <Link href="/history">
                        <button className={styles.ctaBtn}>
                            Start the Journey <ArrowRight size={18} />
                        </button>
                    </Link>
                </div>
            </section>
        </main>
    );
}
