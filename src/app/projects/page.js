"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { ArrowLeft, ArrowUpRight, ChevronLeft, ChevronRight } from "lucide-react";
import { motion } from "motion/react";
import { profil, projects } from "../../data";
import enProjects from "../../data_en";
import ChatWidget from "../../components/ChatWidget";
import useIsMobile from "../../hooks/useIsMobile";
import { useI18n } from "../../i18n";
import
{
    FadeInView,
    InteractiveCard,
    CARD_SPRING,
} from "../../components/MotionPrimitives";

const ALL_CATEGORIES = [
    "Semua",
    "End-to-End Project",
    "Data Science",
    "Data Engineering",
    "Data Analysis",
    "Dashboard",
    "Publikasi",
    "ML/DL Model",
    "Web Development",
    "Mobile App",
];

export default function AllProjects ()
{
    const isMobile = useIsMobile();
    const { t, lang, translateLabel } = useI18n();

    const [ activeFilter, setActiveFilter ] = useState( "Semua" );
    const [ currentPage, setCurrentPage ] = useState( 1 );

    const filteredProjects =
        activeFilter === "Semua"
            ? projects || []
            : ( projects || [] ).filter( ( p ) =>
                ( p.kategori || [] ).filter( Boolean ).includes( activeFilter ),
            );

    const itemsPerPage = isMobile ? 6 : 9;
    const totalPages = Math.max( 1, Math.ceil( filteredProjects.length / itemsPerPage ) );
    const currentPageSafe = Math.min( currentPage, totalPages );
    const startIndex = ( currentPageSafe - 1 ) * itemsPerPage;
    const paginatedProjects = filteredProjects.slice(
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
                        href="/#projects"
                        className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-slate-300 bg-white pl-3 pr-3.5 text-xs font-medium text-slate-800 transition-colors duration-150 hover:border-blue-400 hover:text-blue-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-blue-500 dark:hover:text-blue-400"
                    >
                        <ArrowLeft className="size-3.5" strokeWidth={ 1.75 } />
                        <span>{ t( "back" ) }</span>
                    </Link>

                    <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
                        <div>
                            <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
                                { t( "allProjects" ) }
                            </h1>
                            <p className="mt-2 max-w-2xl text-sm text-slate-600 dark:text-slate-400 sm:text-base">
                                { lang === "en"
                                    ? "Complete archive of data pipelines, machine learning models, published research, and web dashboards."
                                    : "Arsip lengkap pipeline data, model machine learning, publikasi ilmiah, dan dashboard analitik." }
                            </p>
                        </div>
                        <p className="font-mono text-xs tabular-nums text-slate-500 dark:text-slate-400">
                            { filteredProjects.length }{ " " }
                            { lang === "en" ? "projects shown" : "project ditampilkan" }
                        </p>
                    </div>
                </div>

                {/* Filter Kategori dengan Terjemahan + Animasi */ }
                <div role="tablist" className="mt-6 flex flex-wrap gap-2 print:hidden">
                    { ALL_CATEGORIES.map( ( category ) =>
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
                                        layoutId="all-projects-filter"
                                        transition={ CARD_SPRING }
                                        className="absolute inset-0 -z-0 rounded-[7px] bg-slate-900 dark:bg-slate-100"
                                    />
                                ) }
                                <span className="relative z-10">{ translateLabel( category ) }</span>
                            </button>
                        );
                    } ) }
                </div>

                { paginatedProjects.length > 0 ? (
                    <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                        { paginatedProjects.map( ( item, idx ) =>
                        {
                            const enItem = lang === "en" ? enProjects[ item.id ] : null;
                            const title = enItem?.judul || item.judul;
                            const summary = enItem?.ringkasan || item.ringkasan;
                            const tags = ( item.kategori || [] ).filter( Boolean );
                            const visibleTags = tags.slice( 0, 4 );
                            const remainingCount = Math.max( 0, tags.length - 4 );

                            return (
                                <FadeInView key={ item.id } delay={ idx * 0.04 } className="h-full">
                                    <InteractiveCard className="h-full">
                                        <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white p-2 shadow-xs dark:border-slate-800 dark:bg-slate-900 break-inside-avoid">
                                            <Link
                                                href={ `/projects/${ item.id }` }
                                                className="relative aspect-[16/10] w-full overflow-hidden rounded-lg bg-slate-100 outline-1 -outline-offset-1 outline-black/10 dark:bg-slate-800 dark:outline-white/10 print:hidden"
                                            >
                                                { item.image ? (
                                                    <Image
                                                        src={ item.image }
                                                        alt={ title }
                                                        fill
                                                        sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                                                        unoptimized
                                                        className="object-cover transition-transform duration-300 ease-out group-hover:scale-[1.04]"
                                                    />
                                                ) : (
                                                    <div className="flex h-full items-center justify-center text-xs text-slate-500">
                                                        Preview unavailable
                                                    </div>
                                                ) }
                                            </Link>

                                            <div className="flex flex-1 flex-col p-3.5">
                                                <h2 className="line-clamp-2 text-base font-semibold leading-snug text-slate-900 dark:text-white">
                                                    <Link
                                                        href={ `/projects/${ item.id }` }
                                                        className="transition-colors duration-150 hover:text-blue-700 dark:hover:text-blue-400"
                                                    >
                                                        { title }
                                                    </Link>
                                                </h2>
                                                <p className="mt-2 line-clamp-3 flex-1 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                                                    { summary }
                                                </p>

                                                <div className="mt-4 flex flex-wrap gap-1.5">
                                                    { visibleTags.map( ( tag ) => (
                                                        <span
                                                            key={ tag }
                                                            className="rounded-md bg-slate-100 px-2 py-0.5 font-mono text-[11px] text-slate-700 dark:bg-slate-800 dark:text-slate-300"
                                                        >
                                                            { translateLabel( tag ) }
                                                        </span>
                                                    ) ) }
                                                    { remainingCount > 0 && (
                                                        <span className="rounded-md bg-slate-100 px-2 py-0.5 font-mono text-[11px] tabular-nums text-slate-600 dark:bg-slate-800 dark:text-slate-400">
                                                            +{ remainingCount }
                                                        </span>
                                                    ) }
                                                </div>

                                                <div className="mt-4 border-t border-slate-200 pt-3 dark:border-slate-800 print:hidden">
                                                    <Link
                                                        href={ `/projects/${ item.id }` }
                                                        className="inline-flex h-8 items-center gap-1 rounded-lg border border-slate-300 bg-slate-50 pl-3 pr-2.5 text-xs font-semibold text-slate-900 transition-colors duration-150 hover:border-blue-400 hover:bg-blue-50 hover:text-blue-700 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100 dark:hover:border-blue-500 dark:hover:bg-slate-800 dark:hover:text-blue-400"
                                                    >
                                                        <span>{ t( "viewDetail" ) }</span>
                                                        <ArrowUpRight className="size-3.5" strokeWidth={ 1.75 } />
                                                    </Link>
                                                </div>
                                            </div>
                                        </article>
                                    </InteractiveCard>
                                </FadeInView>
                            );
                        } ) }
                    </div>
                ) : (
                    <div className="mt-8 rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center dark:border-slate-700 dark:bg-slate-900">
                        <p className="text-sm text-slate-600 dark:text-slate-400">
                            { t( "projectMissing" ) }
                        </p>
                        <button
                            type="button"
                            onClick={ () => handleFilterChange( "Semua" ) }
                            className="mt-3 inline-flex h-8 items-center rounded-lg border border-slate-300 bg-slate-50 px-3 text-xs font-semibold text-blue-700 dark:border-slate-700 dark:bg-slate-800 dark:text-blue-400"
                        >
                            { lang === "en" ? "Reset filter" : "Tampilkan semua project" }
                        </button>
                    </div>
                ) }

                { totalPages > 1 && (
                    <nav aria-label="Pagination" className="mt-10 flex items-center justify-center gap-1.5 print:hidden">
                        <button
                            type="button"
                            onClick={ () => setCurrentPage( ( prev ) => Math.max( 1, prev - 1 ) ) }
                            disabled={ currentPageSafe === 1 }
                            className="inline-flex h-9 items-center gap-1 rounded-lg border border-slate-300 bg-white pl-2.5 pr-3 text-xs font-medium text-slate-800 transition-colors hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-40 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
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
                                    className={ `inline-flex size-9 items-center justify-center rounded-lg border font-mono text-xs font-medium tabular-nums transition-colors ${ active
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
                            className="inline-flex h-9 items-center gap-1 rounded-lg border border-slate-300 bg-white pl-3 pr-2.5 text-xs font-medium text-slate-800 transition-colors hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-40 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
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
