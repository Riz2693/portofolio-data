"use client";

import Link from "next/link";
import Image from "next/image";
import { useParams } from "next/navigation";
import
{
    ArrowLeft,
    ArrowUpRight,
    ChevronRight,
    ExternalLink,
    Link2,
    Video,
} from "lucide-react";
import { profil, projects } from "../../../data";
import translations from "../../../data_en";
import ChatWidget from "../../../components/ChatWidget";
import { useI18n } from "../../../i18n";
import { FadeInView } from "../../../components/MotionPrimitives";

const normalizeAdditionalInfo = ( additionalInfo = {} ) =>
{
    const links = Array.isArray( additionalInfo.links )
        ? additionalInfo.links
            .filter( ( item ) => item?.url )
            .map( ( item ) => ( {
                label: item.label || "Reference Link",
                url: item.url,
                type: item.type || "reference",
            } ) )
        : [];

    const videos = Array.isArray( additionalInfo.videos )
        ? additionalInfo.videos
            .filter( ( item ) => item?.url || item?.embedUrl )
            .map( ( item ) => ( {
                title: item.title || "Video",
                url: item.url || null,
                embedUrl: item.embedUrl || null,
            } ) )
        : [];

    const notes = Array.isArray( additionalInfo.notes )
        ? additionalInfo.notes.filter( Boolean )
        : [];

    const flowcharts = Array.isArray( additionalInfo.flowcharts )
        ? additionalInfo.flowcharts
            .filter(
                ( f ) =>
                    f?.image ||
                    f?.url ||
                    ( Array.isArray( f?.steps ) && f.steps.length > 0 ),
            )
            .map( ( f ) => ( {
                title: f.title || "Workflow",
                image: f.image || f.url || null,
                steps: Array.isArray( f.steps ) ? f.steps.filter( Boolean ) : [],
                description: f.description || null,
            } ) )
        : [];

    return { links, videos, notes, flowcharts };
};

const getVideoEmbedUrl = ( video ) =>
{
    if ( video?.embedUrl ) return video.embedUrl;
    if ( !video?.url ) return null;

    try
    {
        const parsedUrl = new URL( video.url );
        const host = parsedUrl.hostname.replace( "www.", "" );

        if ( host === "youtube.com" || host === "m.youtube.com" )
        {
            const videoId = parsedUrl.searchParams.get( "v" );
            if ( videoId ) return `https://www.youtube.com/embed/${ videoId }`;
            if ( parsedUrl.pathname.startsWith( "/shorts/" ) )
            {
                const shortId = parsedUrl.pathname.split( "/" )[ 2 ];
                if ( shortId ) return `https://www.youtube.com/embed/${ shortId }`;
            }
            if ( parsedUrl.pathname.startsWith( "/embed/" ) )
            {
                return `https://www.youtube.com${ parsedUrl.pathname }`;
            }
        }
        if ( host === "youtu.be" )
        {
            const shortId = parsedUrl.pathname.replace( "/", "" ).trim();
            if ( shortId ) return `https://www.youtube.com/embed/${ shortId }`;
        }
        if ( host === "vimeo.com" )
        {
            const vimeoId = parsedUrl.pathname.split( "/" ).filter( Boolean )[ 0 ];
            if ( vimeoId ) return `https://player.vimeo.com/video/${ vimeoId }`;
        }
    } catch
    {
        return null;
    }

    return null;
};

export default function ProjectDetail ()
{
    const { id } = useParams();
    const { t, lang, translateLabel } = useI18n();

    const currentIndex = ( projects || [] ).findIndex(
        ( p ) => p.id.toString() === String( id ),
    );
    const project = currentIndex >= 0 ? projects[ currentIndex ] : null;

    if ( !project )
    {
        return (
            <div className="flex min-h-dvh flex-col items-center justify-center bg-slate-50 px-4 text-center text-slate-900 dark:bg-slate-950 dark:text-slate-100">
                <h1 className="text-2xl font-bold">{ t( "projectNotFound" ) }</h1>
                <Link
                    href="/projects"
                    className="mt-6 inline-flex h-10 items-center gap-2 rounded-lg border border-blue-700 bg-blue-700 px-4 text-sm font-medium text-white"
                >
                    <ArrowLeft className="size-4" strokeWidth={ 1.75 } />
                    <span>{ t( "allProjects" ) }</span>
                </Link>
            </div>
        );
    }

    const prevProject = currentIndex > 0 ? projects[ currentIndex - 1 ] : null;
    const nextProject =
        currentIndex < projects.length - 1 ? projects[ currentIndex + 1 ] : null;

    const additionalInfo = normalizeAdditionalInfo( project.additionalInfo );
    const tags = ( project.kategori || [] ).filter( Boolean );

    const tr = translations[ project.id ] || {};
    const title = lang === "en" ? tr.judul || project.judul : project.judul;
    const summary =
        lang === "en" ? tr.ringkasan || project.ringkasan : project.ringkasan;
    const content = lang === "en" ? tr.detail || project.detail : project.detail;
    const problem =
        lang === "en"
            ? tr.problem_statement || project.problem_statement
            : project.problem_statement;
    const results =
        lang === "en" ? tr.results || project.results : project.results;

    return (
        <div className="flex min-h-dvh flex-col bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
            <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-12 sm:px-6 md:py-16 lg:px-8">
                <div className="flex items-center justify-between gap-4">
                    <Link
                        href="/#projects"
                        className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-slate-300 bg-white pl-3 pr-3.5 text-xs font-medium text-slate-800 transition-colors duration-150 hover:border-blue-400 hover:text-blue-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-blue-500 dark:hover:text-blue-400"
                    >
                        <ArrowLeft className="size-3.5" strokeWidth={ 1.75 } />
                        <span>{ t( "back" ) }</span>
                    </Link>

                    <Link
                        href="/projects"
                        className="inline-flex h-9 items-center rounded-lg border border-slate-300 bg-white px-3.5 text-xs font-medium text-slate-800 transition-colors duration-150 hover:border-blue-400 hover:text-blue-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-blue-500 dark:hover:text-blue-400"
                    >
                        { t( "allProjects" ) }
                    </Link>
                </div>

                <FadeInView>
                    <header className="mt-6 border-b border-slate-200 pb-8 dark:border-slate-800">
                        <p className="font-mono text-xs tabular-nums text-blue-700 dark:text-blue-400">
                            { lang === "en" ? "Case Study" : "Studi Kasus" } · #
                            { String( project.id ).padStart( 2, "0" ) }
                        </p>
                        <h1 className="mt-3 max-w-4xl text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl lg:text-5xl">
                            { title }
                        </h1>
                        { summary && (
                            <p className="mt-4 max-w-[68ch] text-base leading-relaxed text-slate-600 dark:text-slate-400 sm:text-lg">
                                { summary }
                            </p>
                        ) }
                    </header>

                    { project.image && (
                        <div className="relative mt-8 aspect-[16/9] w-full overflow-hidden rounded-2xl bg-slate-100 outline-1 -outline-offset-1 outline-black/10 dark:bg-slate-800 dark:outline-white/10 sm:aspect-[21/9]">
                            <Image
                                src={ project.image }
                                alt={ title }
                                fill
                                priority
                                sizes="(max-width: 1152px) 100vw, 1152px"
                                unoptimized
                                className="object-cover"
                            />
                        </div>
                    ) }
                </FadeInView>

                <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12">
                    <div className="space-y-10 lg:col-span-8">
                        <section>
                            <h2 className="text-xl font-semibold tracking-tight text-slate-900 dark:text-white">
                                { t( "projectExplanationTitle" ) }
                            </h2>
                            <div className="mt-4 space-y-4 text-base leading-relaxed text-slate-600 dark:text-slate-400">
                                { content
                                    .split( "\n" )
                                    .filter( Boolean )
                                    .map( ( paragraph, idx ) => (
                                        <p key={ idx } className="max-w-[68ch]">
                                            { paragraph }
                                        </p>
                                    ) ) }
                            </div>
                        </section>

                        { problem && (
                            <section className="border-t border-slate-200 pt-8 dark:border-slate-800">
                                <h2 className="text-xl font-semibold tracking-tight text-slate-900 dark:text-white">
                                    { t( "problemStatementTitle" ) }
                                </h2>
                                <div className="mt-4 space-y-3 text-base leading-relaxed text-slate-600 dark:text-slate-400">
                                    { problem
                                        .split( "\n" )
                                        .filter( Boolean )
                                        .map( ( p, idx ) => (
                                            <p key={ idx } className="max-w-[68ch]">
                                                { p }
                                            </p>
                                        ) ) }
                                </div>
                            </section>
                        ) }

                        { ( results || additionalInfo.notes.length > 0 ) && (
                            <section className="border-t border-slate-200 pt-8 dark:border-slate-800">
                                <h2 className="text-xl font-semibold tracking-tight text-slate-900 dark:text-white">
                                    { t( "resultsTitle" ) }
                                </h2>
                                { results && (
                                    <div className="mt-4 space-y-3 text-base leading-relaxed text-slate-600 dark:text-slate-400">
                                        { results
                                            .split( "\n" )
                                            .filter( Boolean )
                                            .map( ( p, idx ) => (
                                                <p key={ idx } className="max-w-[68ch]">
                                                    { p }
                                                </p>
                                            ) ) }
                                    </div>
                                ) }
                                { additionalInfo.notes.length > 0 && (
                                    <ul className="mt-4 space-y-2.5">
                                        { additionalInfo.notes.map( ( note, idx ) => (
                                            <li
                                                key={ `${ note }-${ idx }` }
                                                className="flex items-start gap-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400 sm:text-base"
                                            >
                                                <span className="mt-2 size-1.5 shrink-0 rounded-full bg-blue-700 dark:bg-blue-400" />
                                                <span>{ note }</span>
                                            </li>
                                        ) ) }
                                    </ul>
                                ) }
                            </section>
                        ) }

                        { additionalInfo.flowcharts.length > 0 && (
                            <section className="border-t border-slate-200 pt-8 dark:border-slate-800">
                                <h2 className="text-xl font-semibold tracking-tight text-slate-900 dark:text-white">
                                    { t( "flowchartWorkflow" ) }
                                </h2>
                                <div className="mt-4 space-y-4">
                                    { additionalInfo.flowcharts.map( ( flow, idx ) => (
                                        <div
                                            key={ idx }
                                            className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900"
                                        >
                                            <h3 className="text-sm font-semibold text-slate-900 dark:text-white">
                                                { flow.title }
                                            </h3>
                                            { flow.steps.length > 0 && (
                                                <ol className="mt-4 flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:items-center">
                                                    { flow.steps.map( ( step, stepIdx ) => (
                                                        <li key={ stepIdx } className="flex items-center gap-2">
                                                            <div className="flex items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-medium text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100">
                                                                <span className="font-mono text-[11px] tabular-nums text-blue-700 dark:text-blue-400">
                                                                    { String( stepIdx + 1 ).padStart( 2, "0" ) }
                                                                </span>
                                                                <span>{ step }</span>
                                                            </div>
                                                            { stepIdx < flow.steps.length - 1 && (
                                                                <ChevronRight className="hidden size-4 text-slate-400 sm:inline" />
                                                            ) }
                                                        </li>
                                                    ) ) }
                                                </ol>
                                            ) }
                                            { flow.image && (
                                                <div className="mt-4 overflow-hidden rounded-lg bg-slate-50 outline-1 -outline-offset-1 outline-black/10 dark:bg-slate-950 dark:outline-white/10">
                                                    <Image
                                                        src={ flow.image }
                                                        alt={ flow.title }
                                                        width={ 1200 }
                                                        height={ 800 }
                                                        unoptimized
                                                        className="h-auto w-full object-contain"
                                                    />
                                                </div>
                                            ) }
                                            { flow.description && (
                                                <p className="mt-3 text-sm text-slate-600 dark:text-slate-400">
                                                    { flow.description }
                                                </p>
                                            ) }
                                        </div>
                                    ) ) }
                                </div>
                            </section>
                        ) }

                        { additionalInfo.videos.length > 0 && (
                            <section className="border-t border-slate-200 pt-8 dark:border-slate-800">
                                <h2 className="flex items-center gap-2 text-xl font-semibold tracking-tight text-slate-900 dark:text-white">
                                    <Video className="size-5 text-slate-500 dark:text-slate-400" strokeWidth={ 1.75 } />
                                    <span>{ t( "videos" ) }</span>
                                </h2>
                                <div className="mt-4 space-y-5">
                                    { additionalInfo.videos.map( ( video, idx ) =>
                                    {
                                        const embedUrl = getVideoEmbedUrl( video );
                                        return (
                                            <div
                                                key={ `${ video.url || video.title }-${ idx }` }
                                                className="rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900"
                                            >
                                                <h3 className="text-sm font-semibold text-slate-900 dark:text-white">
                                                    { video.title }
                                                </h3>
                                                { embedUrl ? (
                                                    <div className="mt-3 aspect-video overflow-hidden rounded-lg border border-slate-200 dark:border-slate-800">
                                                        <iframe
                                                            src={ embedUrl }
                                                            title={ video.title }
                                                            className="h-full w-full"
                                                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                                                            referrerPolicy="strict-origin-when-cross-origin"
                                                            allowFullScreen
                                                        />
                                                    </div>
                                                ) : (
                                                    <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
                                                        { t( "videoNotEmbeddable" ) }
                                                    </p>
                                                ) }
                                                { video.url && (
                                                    <a
                                                        href={ video.url }
                                                        target="_blank"
                                                        rel="noopener noreferrer"
                                                        className="mt-3 inline-flex h-8 items-center gap-1.5 rounded-lg border border-slate-300 bg-slate-50 pl-3 pr-2.5 text-xs font-semibold text-slate-900 hover:border-blue-400 hover:text-blue-700 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100 dark:hover:border-blue-500 dark:hover:text-blue-400"
                                                    >
                                                        <span>{ t( "openVideo" ) }</span>
                                                        <ExternalLink className="size-3.5" strokeWidth={ 1.75 } />
                                                    </a>
                                                ) }
                                            </div>
                                        );
                                    } ) }
                                </div>
                            </section>
                        ) }
                    </div>

                    <aside className="space-y-6 lg:col-span-4 lg:sticky lg:top-24 lg:self-start">
                        { additionalInfo.links.length > 0 && (
                            <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
                                <h2 className="flex items-center gap-2 text-sm font-semibold text-slate-900 dark:text-white">
                                    <Link2 className="size-4 text-slate-500 dark:text-slate-400" strokeWidth={ 1.75 } />
                                    <span>{ t( "links" ) }</span>
                                </h2>
                                <div className="mt-3 space-y-2">
                                    { additionalInfo.links.map( ( item, idx ) => (
                                        <a
                                            key={ `${ item.url }-${ idx }` }
                                            href={ item.url }
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="group flex items-center justify-between gap-3 rounded-lg border border-slate-300 bg-slate-50 px-3.5 py-2.5 transition-colors duration-150 hover:border-blue-400 dark:border-slate-700 dark:bg-slate-950 dark:hover:border-blue-500"
                                        >
                                            <div className="min-w-0">
                                                <p className="truncate text-sm font-medium text-slate-900 group-hover:text-blue-700 dark:text-slate-100 dark:group-hover:text-blue-400">
                                                    { item.label }
                                                </p>
                                                <p className="truncate font-mono text-[11px] text-slate-500 dark:text-slate-400">
                                                    { item.type }
                                                </p>
                                            </div>
                                            <ArrowUpRight className="size-4 shrink-0 text-slate-500 group-hover:text-blue-700 dark:text-slate-400 dark:group-hover:text-blue-400" strokeWidth={ 1.75 } />
                                        </a>
                                    ) ) }
                                </div>
                            </div>
                        ) }

                        <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
                            <h2 className="text-sm font-semibold text-slate-900 dark:text-white">
                                { lang === "en" ? "Topics & Stack" : "Topik & Teknologi" }
                            </h2>
                            <div className="mt-3 flex flex-wrap gap-1.5">
                                { tags.map( ( tag ) => (
                                    <span
                                        key={ tag }
                                        className="rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 font-mono text-[11px] text-slate-700 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-300"
                                    >
                                        { translateLabel( tag ) }
                                    </span>
                                ) ) }
                            </div>
                        </div>
                    </aside>
                </div>

                { ( prevProject || nextProject ) && (
                    <nav
                        aria-label={ lang === "en" ? "Adjacent projects" : "Navigasi project" }
                        className="mt-14 grid grid-cols-1 gap-4 border-t border-slate-200 pt-8 dark:border-slate-800 sm:grid-cols-2 print:hidden"
                    >
                        { prevProject ? (
                            <Link
                                href={ `/projects/${ prevProject.id }` }
                                className="group rounded-xl border border-slate-300 bg-white p-4 transition-colors duration-150 hover:border-blue-400 dark:border-slate-700 dark:bg-slate-900 dark:hover:border-blue-500"
                            >
                                <span className="font-mono text-[11px] text-slate-500 dark:text-slate-400">
                                    ← { t( "prev" ) }
                                </span>
                                <p className="mt-1 line-clamp-1 text-sm font-semibold text-slate-900 group-hover:text-blue-700 dark:text-white dark:group-hover:text-blue-400">
                                    { lang === "en"
                                        ? translations[ prevProject.id ]?.judul || prevProject.judul
                                        : prevProject.judul }
                                </p>
                            </Link>
                        ) : (
                            <div />
                        ) }

                        { nextProject && (
                            <Link
                                href={ `/projects/${ nextProject.id }` }
                                className="group rounded-xl border border-slate-300 bg-white p-4 text-right transition-colors duration-150 hover:border-blue-400 dark:border-slate-700 dark:bg-slate-900 dark:hover:border-blue-500"
                            >
                                <span className="font-mono text-[11px] text-slate-500 dark:text-slate-400">
                                    { t( "next" ) } →
                                </span>
                                <p className="mt-1 line-clamp-1 text-sm font-semibold text-slate-900 group-hover:text-blue-700 dark:text-white dark:group-hover:text-blue-400">
                                    { lang === "en"
                                        ? translations[ nextProject.id ]?.judul || nextProject.judul
                                        : nextProject.judul }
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
