"use client";

import Link from "next/link";
import { useState, useSyncExternalStore } from "react";
import { Menu, X, Sun, Moon, Globe } from "lucide-react";
import { useTheme } from "next-themes";
import { AnimatePresence, motion } from "motion/react";
import { useI18n } from "../i18n";
import { ScrollProgressBar, EASE_OUT_EXPO } from "./MotionPrimitives";

const emptySubscribe = () => () => { };

export default function Navbar ()
{
    const [ isOpen, setIsOpen ] = useState( false );
    const mounted = useSyncExternalStore(
        emptySubscribe,
        () => true,
        () => false,
    );
    const { resolvedTheme, setTheme } = useTheme();
    const { t, lang, switchLang } = useI18n();

    const navLinks = [
        { name: t( "navProject" ), href: "/#projects" },
        { name: t( "navExperience" ), href: "/#resume_formal" },
        { name: t( "navSkills" ), href: "/#tech-stack" },
        { name: t( "navCertifications" ), href: "/#certifications" },
        { name: t( "navContact" ), href: "/#contact" },
    ];

    const isDark = resolvedTheme === "dark";

    return (
        <>
            <ScrollProgressBar />
            <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur-md dark:border-slate-800 dark:bg-slate-950/95 print:hidden">
                <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
                    <Link
                        href="/"
                        className="inline-flex h-9 items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 pl-2 pr-3 text-sm font-semibold tracking-tight text-slate-900 transition-colors duration-150 hover:border-slate-300 hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-100 dark:hover:border-slate-700 dark:hover:bg-slate-800"
                    >
                        <span className="inline-flex size-5 items-center justify-center rounded bg-slate-900 font-mono text-[10px] font-semibold text-white dark:bg-slate-100 dark:text-slate-950">
                            FA
                        </span>
                        <span>Faris Akbar</span>
                    </Link>

                    {/* Navigasi Desktop (Bordered Buttons) */ }
                    <nav aria-label="Primary" className="hidden items-center gap-1.5 md:flex">
                        { navLinks.map( ( item ) => (
                            <Link
                                key={ item.href }
                                href={ item.href }
                                className="inline-flex h-9 items-center rounded-lg border border-slate-200 bg-white px-3 text-xs font-medium text-slate-700 transition-colors duration-150 hover:border-blue-300 hover:bg-blue-50/60 hover:text-blue-700 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:border-blue-500/50 dark:hover:bg-slate-800 dark:hover:text-blue-400"
                            >
                                { item.name }
                            </Link>
                        ) ) }
                    </nav>

                    {/* Kontrol Bahasa & Tema */ }
                    <div className="flex items-center gap-2">
                        <button
                            type="button"
                            onClick={ () => switchLang( lang === "en" ? "id" : "en" ) }
                            aria-label={ t( "toggleLanguage" ) }
                            className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-slate-200 bg-white pl-2.5 pr-3 font-mono text-xs font-medium text-slate-800 transition-colors duration-150 hover:border-slate-300 hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-slate-700 dark:hover:bg-slate-800"
                        >
                            <Globe className="size-3.5 text-slate-500 dark:text-slate-400" strokeWidth={ 1.75 } />
                            <span>{ lang === "en" ? "EN → ID" : "ID → EN" }</span>
                        </button>

                        { mounted && (
                            <button
                                type="button"
                                onClick={ () => setTheme( isDark ? "light" : "dark" ) }
                                aria-label={ isDark ? "Switch to light mode" : "Switch to dark mode" }
                                className="inline-flex size-9 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700 transition-colors duration-150 hover:border-slate-300 hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-900 dark:text-amber-400 dark:hover:border-slate-700 dark:hover:bg-slate-800"
                            >
                                { isDark ? (
                                    <Sun className="size-4" strokeWidth={ 1.75 } />
                                ) : (
                                    <Moon className="size-4" strokeWidth={ 1.75 } />
                                ) }
                            </button>
                        ) }

                        <button
                            type="button"
                            onClick={ () => setIsOpen( ( prev ) => !prev ) }
                            aria-expanded={ isOpen }
                            aria-label={ isOpen ? "Close navigation menu" : "Open navigation menu" }
                            className="inline-flex size-9 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-900 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-100 md:hidden"
                        >
                            { isOpen ? (
                                <X className="size-4" strokeWidth={ 1.75 } />
                            ) : (
                                <Menu className="size-4" strokeWidth={ 1.75 } />
                            ) }
                        </button>
                    </div>
                </div>

                {/* Drawer Mobile */ }
                <AnimatePresence>
                    { isOpen && (
                        <motion.nav
                            aria-label="Mobile"
                            initial={ { opacity: 0, y: -8 } }
                            animate={ { opacity: 1, y: 0 } }
                            exit={ { opacity: 0, y: -8 } }
                            transition={ { duration: 0.2, ease: EASE_OUT_EXPO } }
                            className="max-h-[calc(100dvh-4rem)] overflow-y-auto overscroll-contain border-t border-slate-200 bg-white px-4 py-3 shadow-lg dark:border-slate-800 dark:bg-slate-950 md:hidden"
                        >
                            <div className="grid grid-cols-2 gap-2">
                                { navLinks.map( ( item ) => (
                                    <Link
                                        key={ item.href }
                                        href={ item.href }
                                        onClick={ () => setIsOpen( false ) }
                                        className="inline-flex h-10 items-center justify-center rounded-lg border border-slate-200 bg-slate-50 px-3 text-sm font-medium text-slate-800 hover:border-blue-300 hover:text-blue-700 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-blue-500/50 dark:hover:text-blue-400"
                                    >
                                        { item.name }
                                    </Link>
                                ) ) }
                            </div>
                        </motion.nav>
                    ) }
                </AnimatePresence>
            </header>
        </>
    );
}
