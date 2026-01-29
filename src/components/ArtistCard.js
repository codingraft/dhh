"use client";

import { motion } from "framer-motion";
import { Instagram, Youtube, Music } from "lucide-react";
import Image from "next/image";
import styles from "./ArtistCard.module.css";

export default function ArtistCard({ artist }) {
    return (
        <motion.div
            whileHover={{ y: -10 }}
            className={styles.card}
        >


            <div className={styles.image}>
                <Image
                    src={artist.image}
                    alt={artist.name}
                    fill
                    sizes="(max-width: 768px) 100vw, 300px"
                    style={{ objectFit: 'cover' }}
                />
            </div>

            <div className={styles.content}>
                <div className={styles.header}>
                    <h3 className={styles.name}>{artist.name}</h3>
                    <span className={styles.role}>{artist.role}</span>
                </div>

                <p className={styles.location}>{artist.location}</p>

                <div className={styles.socials}>
                    <a href="#" className={styles.icon}><Instagram size={18} /></a>
                    <a href="#" className={styles.icon}><Youtube size={18} /></a>
                    <a href="#" className={styles.icon}><Music size={18} /></a>
                </div>
            </div>
        </motion.div>
    );
}
