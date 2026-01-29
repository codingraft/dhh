"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Mic2, History, Flame, Menu, Search, MapPin, BookOpen } from "lucide-react";
import styles from "./Navbar.module.css";
import { useState } from "react";
import SearchOverlay from "./SearchOverlay";

const navItems = [
    { name: "History", href: "/history", icon: History },
    { name: "Beefs", href: "/beefs", icon: Flame },
    { name: "Map", href: "/map", icon: MapPin },
    { name: "Dictionary", href: "/dictionary", icon: BookOpen },
    { name: "Artists", href: "/artists", icon: Mic2 },
];

import { usePathname } from "next/navigation";

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
    const [isSearchOpen, setIsSearchOpen] = useState(false);
    const pathname = usePathname();

    return (
        <>
            <nav className={styles.nav}>
                <div className={`container ${styles.container}`}>
                    <Link href="/" className={styles.logo}>
                        DHH<span className={styles.dot}>.</span>
                    </Link>

                    {/* Desktop Nav */}
                    <div className={styles.desktopNav}>
                        {navItems.map((item) => (
                            <Link
                                key={item.name}
                                href={item.href}
                                className={`${styles.link} ${pathname === item.href ? styles.active : ''}`}
                            >
                                <item.icon size={18} />
                                <span>{item.name}</span>
                                {pathname === item.href && (
                                    <motion.div
                                        layoutId="navParams"
                                        className={styles.activeIndicator}
                                        transition={{ type: "spring", stiffness: 300, damping: 30 }}
                                    />
                                )}
                            </Link>
                        ))}
                        <button className={styles.searchBtn} onClick={() => setIsSearchOpen(true)}>
                            <Search size={18} />
                            <span>Search</span>
                            <span className={styles.shortcut}>⌘K</span>
                        </button>
                    </div>

                    {/* Mobile Menu Button */}
                    <div className={styles.mobileActions}>
                        <button className={styles.iconBtn} onClick={() => setIsSearchOpen(true)}>
                            <Search size={22} />
                        </button>
                        <button className={styles.menuBtn} onClick={() => setIsOpen(!isOpen)}>
                            <Menu size={24} />
                        </button>
                    </div>
                </div>

                {/* Mobile Nav */}
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className={styles.mobileNav}
                    >
                        {navItems.map((item) => (
                            <Link
                                key={item.name}
                                href={item.href}
                                className={styles.mobileLink}
                                onClick={() => setIsOpen(false)}
                            >
                                <item.icon size={20} />
                                <span>{item.name}</span>
                            </Link>
                        ))}
                    </motion.div>
                )}
            </nav>
            <SearchOverlay isOpen={isSearchOpen} onClose={() => setIsSearchOpen(false)} />
        </>
    );
}
