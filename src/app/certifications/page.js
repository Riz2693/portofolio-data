"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowLeft, ChevronLeft, ChevronRight, ExternalLink } from "lucide-react";
import { motion } from "motion/react";
import { profil, sertifikasi } from "../../data";
import ChatWidget from "../../components/ChatWidget";
import useIsMobile from "../../hooks/useIsMobile";
import CertificationThumbnail from "../../components/CertificationThumbnail";
import { useI18n } from "../../i18n";
import
{
    FadeInView,
    InteractiveCard,
    CARD_SPRING,
} from "../../components/MotionPrimitives";

const CERT_CATEGORIES = [
    "Semua",
    "Sertifikat Internasional",
    "Sertifikat Nasional",
    "Sertifikat Course & Specialization",
    "Sertifikat Kelulusan",
];

export default function AllCertifications ()
{
    const isMobile = useIsMobile();
    const { t, lang, translateLabel } = useI18n();

    const [ activeFilter, setActiveFilter ] = useState( "Semua" );
    const [ currentPage, setCurrentPage ] = useState( 1 );

    const filteredCerts =
        activeFilter === "Semua"
            ? sertifikasi || []
            : ( sertifikasi || [] ).filter( ( s ) => s.kategori === activeFilter );

    const itemsPerPage = isMobile ? 6 : 9;
    const totalPages = Math.max( 1, Math.ceil( filteredCerts.length / itemsPerPage ) );
    const currentPageSafe = Math.min( currentPage, totalPages );
    const startIndex = ( currentPageSafe - 1 ) * itemsPerPage;
    const paginatedCerts = filteredCerts.slice(
        startIndex,
        startIndex + itemsPerPage,
    );

    const handleFilterChange = ( category ) =>
    {
        setActiveFilter( category );
        setCurrentPage( 1 );
    };

    return (
        <div className="flex min-h-dvh flex-col bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
            <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-12 sm:px-6 md:py-16 lg:px-8">
                <div className="border-b border-slate-200 pb-8 dark:border-slate-800">
                    <Link
                        href="/#certifications"
                        className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-slate-300 bg-white pl-3 pr-3.5 text-xs font-medium text-slate-800 transition-colors duration-150 hover:border-blue-400 hover:text-blue-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-blue-500 dark:hover:text-blue-400"
                    >
                        <ArrowLeft className="size-3.5" strokeWidth={ 1.75 } />
                        <span>{ t( "back" ) }</span>
                    </Link>

                    <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
                        <div>
                            <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
                                { t( "allCertifications" ) }
                            </h1>
                            <p className="mt-2 max-w-2xl text-sm text-slate-600 dark:text-slate-400 sm:text-base">
                                { lang === "en"
                                    ? "Verified international credentials, BNSP national certification, and specialization diplomas."
                                    : "Lisensi internasional, sertifikasi nasional BNSP, spesialisasi, dan sertifikat kelulusan terverifikasi." }
                            </p>
                        </div>
                        <p className="font-mono text-xs tabular-nums text-slate-500 dark:text-slate-400">
                            { filteredCerts.length }{ " " }
                            { lang === "en" ? "credentials" : "sertifikat" }
                        </p>
                    </div>
                </div>

                <div role="tablist" className="mt-6 flex flex-wrap gap-2 print:hidden">
                    { CERT_CATEGORIES.map( ( category ) =>
                    {
                        const active = activeFilter === category;
                        return (
                            <button
                                key={ category }
                                type="button"
                                role="tab"
                                aria-selected={ active }
                                onClick={ () => handleFilterChange( category ) }
                                className={ `relative h-8 rounded-lg border px-3 text-xs font-medium transition-colors duration-150 ${ active
                                    ? "border-slate-900 text-white dark:border-slate-100 dark:text-slate-950"
                                    : "border-slate-300 bg-white text-slate-700 hover:border-slate-400 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:border-slate-600 dark:hover:bg-slate-800"
                                    }` }
                            >
                                { active && (
                                    <motion.span
                                        layoutId="all-certs-filter"
                                        transition={ CARD_SPRING }
                                        className="absolute inset-0 -z-0 rounded-[7px] bg-slate-900 dark:bg-slate-100"
                                    />
                                ) }
                                <span className="relative z-10">{ translateLabel( category ) }</span>
                            </button>
                        );
                    } ) }
                </div>

                { paginatedCerts.length > 0 ? (
                    <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                        { paginatedCerts.map( ( item, idx ) => (
                            <FadeInView key={ item.id } delay={ idx * 0.04 } className="h-full">
                                <InteractiveCard className="h-full">
                                    <a
                                        href={ item.link || "#" }
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white p-2 shadow-xs dark:border-slate-800 dark:bg-slate-900 break-inside-avoid"
                                    >
                                        <div className="relative flex aspect-[16/10] w-full items-center justify-center overflow-hidden rounded-lg bg-slate-100 outline-1 -outline-offset-1 outline-black/10 dark:bg-slate-800 dark:outline-white/10 print:hidden">
                                            <CertificationThumbnail item={ item } />
                                        </div>

                                        <div className="flex flex-1 flex-col p-3.5">
                                            <div className="flex items-center justify-between gap-2 font-mono text-[11px] text-slate-500 dark:text-slate-400">
                                                <span className="truncate">
                                                    { translateLabel( item.kategori ) }
                                                </span>
                                                <span className="shrink-0 tabular-nums">{ item.tahun }</span>
                                            </div>

                                            <h2 className="mt-2 line-clamp-2 text-sm font-semibold leading-snug text-slate-900 transition-colors duration-150 group-hover:text-blue-700 dark:text-white dark:group-hover:text-blue-400">
                                                { item.nama }
                                            </h2>

                                            <p className="mt-1 flex-1 text-xs text-slate-600 dark:text-slate-400">
                                                { item.penerbit }
                                            </p>

                                            <span className="mt-4 inline-flex h-8 w-fit items-center gap-1.5 rounded-lg border border-slate-300 bg-slate-50 pl-3 pr-2.5 text-xs font-semibold text-slate-900 transition-colors duration-150 group-hover:border-blue-400 group-hover:bg-blue-50 group-hover:text-blue-700 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100 dark:group-hover:border-blue-500 dark:group-hover:bg-slate-800 dark:group-hover:text-blue-400 print:hidden">
                                                <span>
                                                    { lang === "en"
                                                        ? "Verify credential"
                                                        : "Verifikasi kredensial" }
                                                </span>
                                                <ExternalLink className="size-3.5" strokeWidth={ 1.75 } />
                                            </span>
                                        </div>
                                    </a>
                                </InteractiveCard>
                            </FadeInView>
                        ) ) }
                    </div>
                ) : (
                    <div className="mt-8 rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center dark:border-slate-700 dark:bg-slate-900">
                        <p className="text-sm text-slate-600 dark:text-slate-400">
                            { t( "certMissing" ) }
                        </p>
                        <button
                            type="button"
                            onClick={ () => handleFilterChange( "Semua" ) }
                            className="mt-3 inline-flex h-8 items-center rounded-lg border border-slate-300 bg-slate-50 px-3 text-xs font-semibold text-blue-700 dark:border-slate-700 dark:bg-slate-800 dark:text-blue-400"
                        >
                            { lang === "en" ? "Reset filter" : "Tampilkan semua sertifikasi" }
                        </button>
                    </div>
                ) }

                { totalPages > 1 && (
                    <nav aria-label="Pagination" className="mt-10 flex items-center justify-center gap-1.5 print:hidden">
                        <button
                            type="button"
                            onClick={ () => setCurrentPage( ( prev ) => Math.max( 1, prev - 1 ) ) }
                            disabled={ currentPageSafe === 1 }
                            className="inline-flex h-9 items-center gap-1 rounded-lg border border-slate-300 bg-white pl-2.5 pr-3 text-xs font-medium text-slate-800 hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-40 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
                        >
                            <ChevronLeft className="size-3.5" strokeWidth={ 1.75 } />
                            <span>{ t( "prev" ) }</span>
                        </button>

                        { Array.from( { length: totalPages }, ( _, idx ) => idx + 1 ).map( ( page ) =>
                        {
                            const active = currentPageSafe === page;
                            return (
                                <button
                                    key={ page }
                                    type="button"
                                    aria-current={ active ? "page" : undefined }
                                    onClick={ () => setCurrentPage( page ) }
                                    className={ `inline-flex size-9 items-center justify-center rounded-lg border font-mono text-xs font-medium tabular-nums ${ active
                                        ? "border-slate-900 bg-slate-900 text-white dark:border-slate-100 dark:bg-slate-100 dark:text-slate-950"
                                        : "border-slate-300 bg-white text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800"
                                        }` }
                                >
                                    { page }
                                </button>
                            );
                        } ) }

                        <button
                            type="button"
                            onClick={ () => setCurrentPage( ( prev ) => Math.min( totalPages, prev + 1 ) ) }
                            disabled={ currentPageSafe === totalPages }
                            className="inline-flex h-9 items-center gap-1 rounded-lg border border-slate-300 bg-white pl-3 pr-2.5 text-xs font-medium text-slate-800 hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-40 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
                        >
                            <span>{ t( "next" ) }</span>
                            <ChevronRight className="size-3.5" strokeWidth={ 1.75 } />
                        </button>
                    </nav>
                ) }
            </main>

            <footer className="border-t border-slate-200 bg-white py-8 dark:border-slate-800 dark:bg-slate-950 print:hidden">
                <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-4 text-xs text-slate-500 dark:text-slate-400 sm:flex-row sm:px-6 lg:px-8">
                    <p>&copy; { new Date().getFullYear() } { profil.nama }.</p>
                    <p className="font-mono">Next.js · Tailwind CSS · Motion</p>
                </div>
            </footer>

            <ChatWidget />
        </div>
    );
}
