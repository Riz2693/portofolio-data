"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { ArrowLeft, Briefcase, Calendar } from "lucide-react";
import { profil, pengalaman } from "../../../data";
import { homeContent } from "../../../homeContent";
import ChatWidget from "../../../components/ChatWidget";
import { useI18n } from "../../../i18n";
import { FadeInView } from "../../../components/MotionPrimitives";

const parseResponsibilities = ( detailText = "" ) =>
{
    const lines = detailText
        .split( "\n" )
        .map( ( line ) => line.trim() )
        .filter( Boolean );

    const intro = [];
    const points = [];

    lines.forEach( ( line ) =>
    {
        const match = line.match( /^\d+\.\s*(.+)$/ );
        if ( match )
        {
            points.push( match[ 1 ] );
        } else
        {
            intro.push( line );
        }
    } );

    return { intro, points };
};

export default function ExperienceDetail ()
{
    const { id } = useParams();
    const { t, lang, translateLabel } = useI18n();

    const currentIndex = ( pengalaman || [] ).findIndex(
        ( p ) => p.id.toString() === String( id ),
    );
    const item = currentIndex >= 0 ? pengalaman[ currentIndex ] : null;

    if ( !item )
    {
        return (
            <div className="flex min-h-dvh flex-col items-center justify-center bg-slate-50 px-4 text-center text-slate-900 dark:bg-slate-950 dark:text-slate-100">
                <h1 className="text-2xl font-bold">
                    { lang === "en" ? "Experience Not Found" : "Pengalaman Tidak Ditemukan" }
                </h1>
                <Link
                    href="/#resume_formal"
                    className="mt-6 inline-flex h-10 items-center gap-2 rounded-lg border border-blue-700 bg-blue-700 px-4 text-sm font-medium text-white"
                >
                    <ArrowLeft className="size-4" strokeWidth={ 1.75 } />
                    <span>{ t( "back" ) }</span>
                </Link>
            </div>
        );
    }

    const prevItem = currentIndex > 0 ? pengalaman[ currentIndex - 1 ] : null;
    const nextItem =
        currentIndex < pengalaman.length - 1 ? pengalaman[ currentIndex + 1 ] : null;

    const rawDetail =
        lang === "en"
            ? homeContent.experiences[ item.id ]?.detail || item.detail
            : item.detail;
    const { intro, points } = parseResponsibilities( rawDetail );
    const tools = Array.isArray( item.additionalInfo?.tools )
        ? item.additionalInfo.tools.filter( Boolean )
        : [];

    return (
        <div className="flex min-h-dvh flex-col bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
            <main className="mx-auto w-full max-w-4xl flex-1 px-4 py-12 sm:px-6 md:py-16 lg:px-8">
                <Link
                    href="/#resume_formal"
                    className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-slate-300 bg-white pl-3 pr-3.5 text-xs font-medium text-slate-800 transition-colors duration-150 hover:border-blue-400 hover:text-blue-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-blue-500 dark:hover:text-blue-400"
                >
                    <ArrowLeft className="size-3.5" strokeWidth={ 1.75 } />
                    <span>{ t( "back" ) }</span>
                </Link>

                <FadeInView>
                    <header className="mt-6 border-b border-slate-200 pb-8 dark:border-slate-800">
                        <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-slate-500 dark:text-slate-400">
                            <span className="inline-flex items-center gap-1.5 tabular-nums">
                                <Calendar className="size-3.5" strokeWidth={ 1.75 } />
                                { item.tahun }
                            </span>
                            <span>·</span>
                            <span className="rounded-md border border-slate-200 bg-slate-100 px-2 py-0.5 text-slate-800 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200">
                                { translateLabel( item.tipe ) }
                            </span>
                        </div>

                        <h1 className="mt-3 text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
                            { item.peran }
                        </h1>

                        <p className="mt-2 inline-flex items-center gap-2 text-base font-medium text-blue-700 dark:text-blue-400">
                            <Briefcase className="size-4" strokeWidth={ 1.75 } />
                            <span>{ item.instansi }</span>
                        </p>
                    </header>

                    <article className="mt-8 space-y-6">
                        { intro.map( ( text, idx ) => (
                            <p
                                key={ idx }
                                className="max-w-[68ch] text-base leading-relaxed text-slate-600 dark:text-slate-400"
                            >
                                { text }
                            </p>
                        ) ) }

                        { points.length > 0 && (
                            <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
                                <h2 className="text-sm font-semibold text-slate-900 dark:text-white">
                                    { lang === "en"
                                        ? "Key Responsibilities & Impact"
                                        : "Tanggung Jawab & Kontribusi Utama" }
                                </h2>
                                <ol className="mt-4 divide-y divide-slate-200 dark:divide-slate-800">
                                    { points.map( ( point, idx ) => (
                                        <li
                                            key={ idx }
                                            className="flex items-start gap-4 py-3.5 text-sm leading-relaxed text-slate-600 first:pt-0 last:pb-0 dark:text-slate-400 sm:text-base"
                                        >
                                            <span className="mt-0.5 font-mono text-xs font-semibold tabular-nums text-blue-700 dark:text-blue-400">
                                                { String( idx + 1 ).padStart( 2, "0" ) }
                                            </span>
                                            <span>{ point }</span>
                                        </li>
                                    ) ) }
                                </ol>
                            </div>
                        ) }

                        { tools.length > 0 && (
                            <section className="pt-2">
                                <h2 className="text-sm font-semibold text-slate-900 dark:text-white">
                                    { lang === "en" ? "Tools & Technologies" : "Alat & Teknologi" }
                                </h2>
                                <div className="mt-3 flex flex-wrap gap-2">
                                    { tools.map( ( tool ) => (
                                        <span
                                            key={ tool }
                                            className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 font-mono text-xs text-slate-800 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200"
                                        >
                                            { tool }
                                        </span>
                                    ) ) }
                                </div>
                            </section>
                        ) }
                    </article>
                </FadeInView>

                { ( prevItem || nextItem ) && (
                    <nav
                        aria-label={ lang === "en" ? "Adjacent roles" : "Navigasi pengalaman" }
                        className="mt-14 grid grid-cols-1 gap-4 border-t border-slate-200 pt-8 dark:border-slate-800 sm:grid-cols-2 print:hidden"
                    >
                        { prevItem ? (
                            <Link
                                href={ `/experience/${ prevItem.id }` }
                                className="group rounded-xl border border-slate-300 bg-white p-4 transition-colors duration-150 hover:border-blue-400 dark:border-slate-700 dark:bg-slate-900 dark:hover:border-blue-500"
                            >
                                <span className="font-mono text-[11px] text-slate-500 dark:text-slate-400">
                                    ← { t( "prev" ) }
                                </span>
                                <p className="mt-1 line-clamp-1 text-sm font-semibold text-slate-900 group-hover:text-blue-700 dark:text-white dark:group-hover:text-blue-400">
                                    { prevItem.peran }
                                </p>
                                <p className="text-xs text-slate-500 dark:text-slate-400">
                                    { prevItem.instansi }
                                </p>
                            </Link>
                        ) : (
                            <div />
                        ) }

                        { nextItem && (
                            <Link
                                href={ `/experience/${ nextItem.id }` }
                                className="group rounded-xl border border-slate-300 bg-white p-4 text-right transition-colors duration-150 hover:border-blue-400 dark:border-slate-700 dark:bg-slate-900 dark:hover:border-blue-500"
                            >
                                <span className="font-mono text-[11px] text-slate-500 dark:text-slate-400">
                                    { t( "next" ) } →
                                </span>
                                <p className="mt-1 line-clamp-1 text-sm font-semibold text-slate-900 group-hover:text-blue-700 dark:text-white dark:group-hover:text-blue-400">
                                    { nextItem.peran }
                                </p>
                                <p className="text-xs text-slate-500 dark:text-slate-400">
                                    { nextItem.instansi }
                                </p>
                            </Link>
                        ) }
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
