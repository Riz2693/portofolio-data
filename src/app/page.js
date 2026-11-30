"use client";

import Link from "next/link";
import Image from "next/image";
import { useState, useRef, useEffect } from "react";
import
{
  ArrowUpRight,
  Download,
  Mail,
  Phone,
  Copy,
  Check,
  ExternalLink,
} from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { AnimatePresence, motion } from "motion/react";
import
{
  profil,
  projects,
  pengalaman,
  volunteer,
  pendidikan,
  sertifikasi,
  techStack,
  pelatihan,
} from "../data";
import enProjects from "../data_en";
import { homeContent } from "../homeContent";
import { useI18n } from "../i18n";
import ChatWidget from "../components/ChatWidget";
import PrintButton from "../components/PrintButton";
import CertificationThumbnail from "../components/CertificationThumbnail";
import
{
  FadeInView,
  InteractiveCard,
  EASE_OUT_EXPO,
  CARD_SPRING,
} from "../components/MotionPrimitives";

const HERO_IMAGES = [
  "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?q=80&w=2000&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=2000&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2000&auto=format&fit=crop",
];

const PROJECT_CATEGORIES = [
  "Semua",
  "End-to-End Project",
  "Data Engineering",
  "Data Science",
  "ML/DL Model",
  "Publikasi",
  "Dashboard",
  "Web Development",
];

const CERT_CATEGORIES = [
  "Semua",
  "Sertifikat Internasional",
  "Sertifikat Nasional",
  "Sertifikat Course & Specialization",
  "Sertifikat Kelulusan",
];

function FilterTabs ( { items, active, onChange, layoutGroup, translateLabel } )
{
  return (
    <div role="tablist" className="mt-6 flex flex-wrap gap-2 print:hidden">
      { items.map( ( item ) =>
      {
        const isActive = active === item;
        return (
          <button
            key={ item }
            type="button"
            role="tab"
            aria-selected={ isActive }
            onClick={ () => onChange( item ) }
            className={ `relative h-8 rounded-lg border px-3 text-xs font-medium transition-colors duration-150 ${ isActive
              ? "border-slate-900 text-white dark:border-slate-100 dark:text-slate-950"
              : "border-slate-300 bg-white text-slate-700 hover:border-slate-400 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:border-slate-600 dark:hover:bg-slate-800"
              }` }
          >
            { isActive && (
              <motion.span
                layoutId={ layoutGroup }
                transition={ CARD_SPRING }
                className="absolute inset-0 -z-0 rounded-[7px] bg-slate-900 dark:bg-slate-100"
              />
            ) }
            <span className="relative z-10">{ translateLabel( item ) }</span>
          </button>
        );
      } ) }
    </div>
  );
}

export default function Home ()
{
  const componentRef = useRef( null );
  const { t, lang, translateLabel } = useI18n();

  const [ heroIndex, setHeroIndex ] = useState( 0 );
  const [ activeProjectFilter, setActiveProjectFilter ] = useState( "Semua" );
  const [ activeTechFilter, setActiveTechFilter ] = useState( "Semua" );
  const [ activeCertFilter, setActiveCertFilter ] = useState( "Semua" );

  const [ copiedEmail, setCopiedEmail ] = useState( false );
  const [ formData, setFormData ] = useState( { nama: "", email: "", pesan: "" } );
  const [ isSubmitting, setIsSubmitting ] = useState( false );
  const [ submitStatus, setSubmitStatus ] = useState( null );

  useEffect( () =>
  {
    const timer = window.setInterval( () =>
    {
      setHeroIndex( ( prev ) => ( prev + 1 ) % HERO_IMAGES.length );
    }, 8000 );
    return () => window.clearInterval( timer );
  }, [] );

  const filteredProjects =
    activeProjectFilter === "Semua"
      ? projects || []
      : ( projects || [] ).filter( ( p ) =>
        ( p.kategori || [] ).filter( Boolean ).includes( activeProjectFilter ),
      );
  const featuredProjects = filteredProjects.slice( 0, 6 );

  const techCategories = [ "Semua", ...( techStack || [] ).map( ( g ) => g.kategori ) ];
  const visibleTechGroups =
    activeTechFilter === "Semua"
      ? techStack || []
      : ( techStack || [] ).filter( ( g ) => g.kategori === activeTechFilter );

  const filteredCerts =
    activeCertFilter === "Semua"
      ? sertifikasi || []
      : ( sertifikasi || [] ).filter( ( c ) => c.kategori === activeCertFilter );
  const featuredCerts = filteredCerts.slice( 0, 6 );

  const handleCopyEmail = async () =>
  {
    try
    {
      await navigator.clipboard.writeText( profil.kontak.email );
      setCopiedEmail( true );
      window.setTimeout( () => setCopiedEmail( false ), 1800 );
    } catch { }
  };

  const handleSubmit = async ( e ) =>
  {
    e.preventDefault();
    setIsSubmitting( true );
    setSubmitStatus( null );
    try
    {
      const res = await fetch( "/api/send", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify( formData ),
      } );
      if ( !res.ok ) throw new Error( "Failed" );
      setSubmitStatus( "success" );
      setFormData( { nama: "", email: "", pesan: "" } );
    } catch
    {
      setSubmitStatus( "error" );
    } finally
    {
      setIsSubmitting( false );
    }
  };

  const bioText =
    lang === "en" ? homeContent.profileDescription : profil.deskripsi;

  return (
    <div className="min-h-dvh bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
      <main ref={ componentRef }>
        {/* ================= 1. HERO WITH BACKGROUND PHOTOGRAPHY ================= */ }
        <section
          id="about"
          className="relative overflow-hidden border-b border-slate-200 dark:border-slate-800"
        >
          {/* Background Image Slideshow */ }
          <div className="pointer-events-none absolute inset-0 z-0 print:hidden">
            <AnimatePresence mode="sync">
              <motion.div
                key={ heroIndex }
                initial={ { opacity: 0, scale: 1.04 } }
                animate={ { opacity: 1, scale: 1 } }
                exit={ { opacity: 0 } }
                transition={ { duration: 1.1, ease: EASE_OUT_EXPO } }
                className="absolute inset-0"
              >
                <Image
                  src={ HERO_IMAGES[ heroIndex ] }
                  alt=""
                  fill
                  priority={ heroIndex === 0 }
                  sizes="100vw"
                  unoptimized
                  className="object-cover"
                />
              </motion.div>
            </AnimatePresence>
            {/* Scrim adaptif untuk Light Mode dan Dark Mode */ }
            <div className="absolute inset-0 bg-gradient-to-b from-slate-50/88 via-slate-50/82 to-slate-50 dark:from-slate-950/82 dark:via-slate-950/78 dark:to-slate-950" />
          </div>

          <div className="relative z-10 mx-auto max-w-6xl px-4 py-14 sm:px-6 md:py-20 lg:px-8">
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start lg:gap-12">
              <div className="lg:col-span-7">
                <motion.p
                  initial={ { opacity: 0, y: 12 } }
                  animate={ { opacity: 1, y: 0 } }
                  transition={ { duration: 0.45, delay: 0.04, ease: EASE_OUT_EXPO } }
                  className="inline-flex items-center rounded-md border border-blue-200 bg-white/90 px-2.5 py-1 font-mono text-xs font-medium text-blue-700 dark:border-blue-900 dark:bg-slate-900/90 dark:text-blue-400"
                >
                  { lang === "en"
                    ? "Data Engineering · Machine Learning · Analytics"
                    : "Data Engineering · Machine Learning · Analitik" }
                </motion.p>

                <motion.h1
                  initial={ { opacity: 0, y: 14 } }
                  animate={ { opacity: 1, y: 0 } }
                  transition={ { duration: 0.5, delay: 0.12, ease: EASE_OUT_EXPO } }
                  className="mt-4 text-4xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-5xl"
                >
                  { profil.nama }
                </motion.h1>

                <motion.p
                  initial={ { opacity: 0, y: 14 } }
                  animate={ { opacity: 1, y: 0 } }
                  transition={ { duration: 0.5, delay: 0.2, ease: EASE_OUT_EXPO } }
                  className="mt-5 max-w-[62ch] text-base leading-relaxed text-slate-700 dark:text-slate-300 sm:text-lg"
                >
                  { bioText || t( "profileSummaryMissing" ) }
                </motion.p>

                {/* Primary & Secondary Bordered Actions */ }
                <motion.div
                  initial={ { opacity: 0, y: 14 } }
                  animate={ { opacity: 1, y: 0 } }
                  transition={ { duration: 0.5, delay: 0.28, ease: EASE_OUT_EXPO } }
                  className="mt-8 flex flex-wrap items-center gap-3 print:hidden"
                >
                  <motion.a
                    href={ profil.cvFile }
                    download
                    whileTap={ { scale: 0.98 } }
                    transition={ CARD_SPRING }
                    className="inline-flex h-10 items-center justify-center gap-2 rounded-lg border border-blue-700 bg-blue-700 pl-3.5 pr-4 text-sm font-medium text-white shadow-xs hover:bg-blue-800 dark:border-blue-500 dark:bg-blue-600 dark:hover:bg-blue-500"
                  >
                    <Download className="size-4" strokeWidth={ 1.75 } />
                    <span>{ t( "downloadCv" ) }</span>
                  </motion.a>

                  <PrintButton
                    contentRef={ componentRef }
                    label={ lang === "en" ? "Export Portfolio PDF" : "Simpan PDF" }
                  />

                  <a
                    href="#contact"
                    className="inline-flex h-10 items-center justify-center gap-1.5 rounded-lg border border-slate-300 bg-white pl-4 pr-3.5 text-sm font-medium text-slate-900 shadow-xs transition-colors duration-150 hover:border-slate-400 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:border-slate-600 dark:hover:bg-slate-800"
                  >
                    <span>{ t( "navContact" ) }</span>
                    <ArrowUpRight className="size-4 text-slate-500 dark:text-slate-400" strokeWidth={ 1.75 } />
                  </a>
                </motion.div>

                {/* Direct Social Buttons (All Bordered) */ }
                <motion.div
                  initial={ { opacity: 0, y: 14 } }
                  animate={ { opacity: 1, y: 0 } }
                  transition={ { duration: 0.5, delay: 0.36, ease: EASE_OUT_EXPO } }
                  className="mt-7 flex flex-wrap items-center gap-2 border-t border-slate-200/80 pt-5 dark:border-slate-800"
                >
                  <a
                    href={ profil.kontak.linkedin }
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-9 items-center gap-2 rounded-lg border border-slate-300 bg-white/90 pl-3 pr-3.5 text-xs font-medium text-slate-800 transition-colors duration-150 hover:border-blue-400 hover:text-blue-700 dark:border-slate-700 dark:bg-slate-900/90 dark:text-slate-200 dark:hover:border-blue-500 dark:hover:text-blue-400"
                  >
                    <FaLinkedin className="size-3.5" />
                    <span>LinkedIn</span>
                  </a>
                  <a
                    href={ profil.kontak.github }
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-9 items-center gap-2 rounded-lg border border-slate-300 bg-white/90 pl-3 pr-3.5 text-xs font-medium text-slate-800 transition-colors duration-150 hover:border-blue-400 hover:text-blue-700 dark:border-slate-700 dark:bg-slate-900/90 dark:text-slate-200 dark:hover:border-blue-500 dark:hover:text-blue-400"
                  >
                    <FaGithub className="size-3.5" />
                    <span>GitHub</span>
                  </a>
                  <a
                    href={ `mailto:${ profil.kontak.email }` }
                    className="inline-flex h-9 items-center gap-2 rounded-lg border border-slate-300 bg-white/90 pl-3 pr-3.5 text-xs font-medium text-slate-800 transition-colors duration-150 hover:border-blue-400 hover:text-blue-700 dark:border-slate-700 dark:bg-slate-900/90 dark:text-slate-200 dark:hover:border-blue-500 dark:hover:text-blue-400"
                  >
                    <Mail className="size-3.5" strokeWidth={ 1.75 } />
                    <span>{ profil.kontak.email }</span>
                  </a>
                  <a
                    href={ profil.kontak.whatsapp }
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-9 items-center gap-2 rounded-lg border border-slate-300 bg-white/90 pl-3 pr-3.5 text-xs font-medium text-slate-800 transition-colors duration-150 hover:border-blue-400 hover:text-blue-700 dark:border-slate-700 dark:bg-slate-900/90 dark:text-slate-200 dark:hover:border-blue-500 dark:hover:text-blue-400"
                  >
                    <Phone className="size-3.5" strokeWidth={ 1.75 } />
                    <span>WhatsApp</span>
                  </a>
                </motion.div>
              </div>

              {/* Candidate Snapshot Dossier (Solid Elevated Card) */ }
              <motion.aside
                initial={ { opacity: 0, y: 18 } }
                animate={ { opacity: 1, y: 0 } }
                transition={ { duration: 0.55, delay: 0.24, ease: EASE_OUT_EXPO } }
                className="rounded-2xl border border-slate-200 bg-white/95 p-6 shadow-[0_1px_2px_rgba(15,23,42,0.05),0_10px_28px_rgba(15,23,42,0.06)] backdrop-blur-sm dark:border-slate-800 dark:bg-slate-900/95 dark:shadow-[0_12px_32px_rgba(0,0,0,0.4)] lg:col-span-5"
              >
                <div className="flex items-center justify-between gap-2">
                  <h2 className="text-sm font-semibold text-slate-900 dark:text-white">
                    { lang === "en" ? "Candidate Snapshot" : "Ringkasan Kandidat" }
                  </h2>
                  {/* Kontrol Background Slideshow */ }
                  <div
                    className="flex items-center gap-1.5 print:hidden"
                    aria-label="Hero backdrop slides"
                  >
                    { HERO_IMAGES.map( ( _, idx ) => (
                      <button
                        key={ idx }
                        type="button"
                        onClick={ () => setHeroIndex( idx ) }
                        aria-label={ `Slide ${ idx + 1 }` }
                        className={ `h-2 rounded-full border transition-all duration-200 ${ heroIndex === idx
                          ? "w-5 border-blue-700 bg-blue-700 dark:border-blue-400 dark:bg-blue-400"
                          : "w-2 border-slate-300 bg-slate-200 hover:border-slate-400 dark:border-slate-700 dark:bg-slate-800"
                          }` }
                      />
                    ) ) }
                  </div>
                </div>

                <dl className="mt-4 divide-y divide-slate-200 text-sm dark:divide-slate-800">
                  <div className="flex items-baseline justify-between gap-4 py-3">
                    <dt className="text-slate-600 dark:text-slate-400">
                      { lang === "en" ? "Education" : "Pendidikan" }
                    </dt>
                    <dd className="text-right font-medium text-slate-900 dark:text-slate-100">
                      S1 Teknik Informatika, UAD
                    </dd>
                  </div>
                  <div className="flex items-baseline justify-between gap-4 py-3">
                    <dt className="text-slate-600 dark:text-slate-400">
                      { lang === "en" ? "GPA" : "IPK" }
                    </dt>
                    <dd className="font-mono font-semibold tabular-nums text-slate-900 dark:text-slate-100">
                      3.77 / 4.00
                    </dd>
                  </div>
                  <div className="flex items-baseline justify-between gap-4 py-3">
                    <dt className="text-slate-600 dark:text-slate-400">
                      { lang === "en" ? "Key Credentials" : "Sertifikasi Utama" }
                    </dt>
                    <dd className="text-right font-medium text-slate-900 dark:text-slate-100">
                      TensorFlow Dev · BNSP ADS
                    </dd>
                  </div>
                  <div className="flex items-baseline justify-between gap-4 py-3">
                    <dt className="text-slate-600 dark:text-slate-400">
                      { lang === "en" ? "Publications" : "Publikasi Ilmiah" }
                    </dt>
                    <dd className="text-right font-medium text-slate-900 dark:text-slate-100">
                      IEEE Xplore &amp; SINTA
                    </dd>
                  </div>
                  <div className="flex items-baseline justify-between gap-4 py-3">
                    <dt className="text-slate-600 dark:text-slate-400">
                      { lang === "en" ? "Shipped Portfolio" : "Total Karya" }
                    </dt>
                    <dd className="font-mono font-semibold tabular-nums text-slate-900 dark:text-slate-100">
                      { projects.length } { lang === "en" ? "projects" : "project" } ·{ " " }
                      { sertifikasi.length } { lang === "en" ? "certs" : "sertifikat" }
                    </dd>
                  </div>
                </dl>
              </motion.aside>
            </div>
          </div>
        </section>

        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          {/* ================= 2. SELECTED PROJECTS ================= */ }
          <section
            id="projects"
            className="border-b border-slate-200 py-14 dark:border-slate-800 md:py-20"
          >
            <FadeInView>
              <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <h2 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-3xl">
                    { t( "featuredProjects" ) }
                  </h2>
                  <p className="mt-2 max-w-xl text-sm text-slate-600 dark:text-slate-400 sm:text-base">
                    { lang === "en"
                      ? "End-to-end data pipelines, machine learning models, published research, and interactive dashboards."
                      : "Pipeline data end-to-end, model machine learning, riset terpublikasi, dan dashboard analitik." }
                  </p>
                </div>
                <Link
                  href="/projects"
                  className="inline-flex h-9 w-fit items-center gap-1.5 rounded-lg border border-slate-300 bg-white pl-3.5 pr-3 text-xs font-semibold text-slate-900 transition-colors duration-150 hover:border-blue-400 hover:text-blue-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:border-blue-500 dark:hover:text-blue-400 print:hidden"
                >
                  <span>
                    { t( "allProjects" ) } ({ projects.length })
                  </span>
                  <ArrowUpRight className="size-3.5" strokeWidth={ 1.75 } />
                </Link>
              </div>

              <FilterTabs
                items={ PROJECT_CATEGORIES }
                active={ activeProjectFilter }
                onChange={ setActiveProjectFilter }
                layoutGroup="home-project-filter"
                translateLabel={ translateLabel }
              />
            </FadeInView>

            { featuredProjects.length > 0 ? (
              <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                { featuredProjects.map( ( project, idx ) =>
                {
                  const enItem = lang === "en" ? enProjects[ project.id ] : null;
                  const title = enItem?.judul || project.judul;
                  const summary = enItem?.ringkasan || project.ringkasan;
                  const tags = ( project.kategori || [] ).filter( Boolean );
                  const visibleTags = tags.slice( 0, 3 );
                  const remainingCount = Math.max( 0, tags.length - 3 );

                  return (
                    <FadeInView key={ project.id } delay={ idx * 0.04 } className="h-full">
                      <InteractiveCard className="h-full">
                        <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white p-2 shadow-[0_1px_2px_rgba(15,23,42,0.04),0_6px_20px_rgba(15,23,42,0.04)] dark:border-slate-800 dark:bg-slate-900 dark:shadow-[0_6px_24px_rgba(0,0,0,0.3)] break-inside-avoid">
                          <Link
                            href={ `/projects/${ project.id }` }
                            className="relative aspect-[16/10] w-full overflow-hidden rounded-lg bg-slate-100 outline-1 -outline-offset-1 outline-black/10 dark:bg-slate-800 dark:outline-white/10 print:hidden"
                          >
                            { project.image ? (
                              <Image
                                src={ project.image }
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
                            <h3 className="line-clamp-2 text-base font-semibold leading-snug text-slate-900 dark:text-white">
                              <Link
                                href={ `/projects/${ project.id }` }
                                className="transition-colors duration-150 hover:text-blue-700 dark:hover:text-blue-400"
                              >
                                { title }
                              </Link>
                            </h3>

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
                                href={ `/projects/${ project.id }` }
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
              <div className="mt-8 rounded-2xl border border-dashed border-slate-300 bg-white p-8 text-center dark:border-slate-700 dark:bg-slate-900">
                <p className="text-sm text-slate-600 dark:text-slate-400">
                  { t( "projectMissing" ) }
                </p>
                <button
                  type="button"
                  onClick={ () => setActiveProjectFilter( "Semua" ) }
                  className="mt-3 inline-flex h-8 items-center rounded-lg border border-slate-300 bg-slate-50 px-3 text-xs font-semibold text-blue-700 hover:border-blue-400 dark:border-slate-700 dark:bg-slate-800 dark:text-blue-400"
                >
                  { lang === "en" ? "Show all projects" : "Tampilkan semua project" }
                </button>
              </div>
            ) }
          </section>

          {/* ================= 3. EXPERIENCE & EDUCATION ================= */ }
          <section
            id="resume_formal"
            className="border-b border-slate-200 py-14 dark:border-slate-800 md:py-20"
          >
            <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
              <FadeInView className="lg:col-span-4 lg:sticky lg:top-24 lg:self-start">
                <h2 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-3xl">
                  { lang === "en"
                    ? "Experience & Education"
                    : "Pengalaman & Pendidikan" }
                </h2>
                <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
                  { lang === "en"
                    ? "Track record across analytics consulting, ML engineering, academic research, and teaching."
                    : "Rekam jejak di analitik data, machine learning engineering, riset akademik, dan asistensi pengajaran." }
                </p>

                <div className="mt-8 space-y-5 border-t border-slate-200 pt-6 dark:border-slate-800">
                  <h3 className="text-sm font-semibold text-slate-900 dark:text-white">
                    { lang === "en" ? "Formal Education" : "Pendidikan Formal" }
                  </h3>
                  { ( pendidikan || [] ).map( ( edu ) => (
                    <div key={ edu.id } className="break-inside-avoid">
                      <p className="font-mono text-xs tabular-nums text-slate-500 dark:text-slate-400">
                        { edu.tahun }
                      </p>
                      <h4 className="mt-1 text-sm font-semibold text-slate-900 dark:text-white">
                        { edu.sekolah }
                      </h4>
                      <p className="text-sm text-slate-600 dark:text-slate-400">
                        { edu.jurusan }
                      </p>
                      <p className="mt-1 font-mono text-xs font-medium tabular-nums text-blue-700 dark:text-blue-400">
                        { edu.nilai }
                      </p>
                    </div>
                  ) ) }
                </div>
              </FadeInView>

              <div className="lg:col-span-8">
                <ol className="divide-y divide-slate-200 border-t border-slate-200 dark:divide-slate-800 dark:border-slate-800 lg:border-t-0">
                  { ( pengalaman || [] ).map( ( item, idx ) =>
                  {
                    const summary =
                      lang === "en"
                        ? homeContent.experiences[ item.id ]?.summary || item.ringkasan
                        : item.ringkasan;
                    const tools = item.additionalInfo?.tools;

                    return (
                      <li
                        key={ item.id }
                        className="py-6 first:pt-6 lg:first:pt-0 break-inside-avoid"
                      >
                        <FadeInView delay={ idx * 0.04 }>
                          <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                            <div>
                              <h3 className="text-base font-semibold text-slate-900 dark:text-white">
                                { item.peran }
                              </h3>
                              <p className="mt-0.5 text-sm font-medium text-blue-700 dark:text-blue-400">
                                { item.instansi }
                                <span className="ml-2 rounded-md border border-slate-200 bg-slate-100 px-2 py-0.5 font-mono text-[11px] font-normal text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300">
                                  { translateLabel( item.tipe ) }
                                </span>
                              </p>
                            </div>
                            <span className="shrink-0 font-mono text-xs tabular-nums text-slate-500 dark:text-slate-400">
                              { item.tahun }
                            </span>
                          </div>

                          <p className="mt-3 max-w-[68ch] text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                            { summary }
                          </p>

                          <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                            <div className="flex flex-wrap gap-1.5">
                              { Array.isArray( tools ) &&
                                tools.map( ( tool ) => (
                                  <span
                                    key={ tool }
                                    className="rounded-md border border-slate-200 bg-white px-2 py-0.5 font-mono text-[11px] text-slate-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-400"
                                  >
                                    { tool }
                                  </span>
                                ) ) }
                            </div>

                            <Link
                              href={ `/experience/${ item.id }` }
                              className="inline-flex h-8 items-center gap-1 rounded-lg border border-slate-300 bg-white pl-3 pr-2.5 text-xs font-semibold text-slate-900 transition-colors duration-150 hover:border-blue-400 hover:text-blue-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:border-blue-500 dark:hover:text-blue-400 print:hidden"
                            >
                              <span>{ t( "viewDetail" ) }</span>
                              <ArrowUpRight className="size-3.5" strokeWidth={ 1.75 } />
                            </Link>
                          </div>
                        </FadeInView>
                      </li>
                    );
                  } ) }
                </ol>
              </div>
            </div>
          </section>

          {/* ================= 4. INTENSIVE TRAINING & VOLUNTEER ================= */ }
          <section
            id="resume_nonformal"
            className="border-b border-slate-200 py-14 dark:border-slate-800 md:py-20"
          >
            <FadeInView>
              <h2 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-3xl">
                { lang === "en"
                  ? "Intensive Programs & Fellowships"
                  : "Pelatihan Intensif & Beasiswa" }
              </h2>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
                { lang === "en"
                  ? "Structured bootcamps and scholarship tracks reinforcing production data & AI engineering."
                  : "Program beasiswa dan bootcamp intensif untuk memperdalam data engineering dan AI." }
              </p>

              <div className="mt-8 divide-y divide-slate-200 rounded-2xl border border-slate-200 bg-white shadow-xs dark:divide-slate-800 dark:border-slate-800 dark:bg-slate-900">
                { ( pelatihan || [] ).map( ( item ) =>
                {
                  const summary =
                    lang === "en"
                      ? homeContent.trainings[ item.id ]?.summary || item.ringkasan
                      : item.ringkasan;
                  return (
                    <div
                      key={ item.id }
                      className="grid grid-cols-1 gap-3 p-5 md:grid-cols-12 md:gap-6 break-inside-avoid"
                    >
                      <div className="md:col-span-4">
                        <p className="font-mono text-xs tabular-nums text-slate-500 dark:text-slate-400">
                          { item.tahun }
                        </p>
                        <h3 className="mt-1 text-sm font-semibold text-slate-900 dark:text-white">
                          { item.nama }
                        </h3>
                        <p className="mt-0.5 text-xs font-medium text-blue-700 dark:text-blue-400">
                          { item.instansi }
                        </p>
                      </div>
                      <div className="md:col-span-8">
                        <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                          { summary }
                        </p>
                        <p className="mt-2 font-mono text-[11px] text-slate-500 dark:text-slate-400">
                          { item.kategori }
                        </p>
                      </div>
                    </div>
                  );
                } ) }
              </div>

              { Array.isArray( volunteer ) && volunteer.length > 0 && (
                <div className="mt-10">
                  <h3 className="text-base font-semibold text-slate-900 dark:text-white">
                    { lang === "en" ? "Volunteering & Community" : "Aktivitas Volunteer" }
                  </h3>
                  <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
                    { volunteer.map( ( v ) => (
                      <div
                        key={ v.id }
                        className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900"
                      >
                        <div className="flex items-baseline justify-between gap-2">
                          <h4 className="text-sm font-semibold text-slate-900 dark:text-white">
                            { v.peran }
                          </h4>
                          <span className="font-mono text-xs tabular-nums text-slate-500 dark:text-slate-400">
                            { v.tahun }
                          </span>
                        </div>
                        <p className="mt-0.5 text-xs font-medium text-blue-700 dark:text-blue-400">
                          { v.event }
                        </p>
                        <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
                          { v.deskripsi }
                        </p>
                      </div>
                    ) ) }
                  </div>
                </div>
              ) }
            </FadeInView>
          </section>

          {/* ================= 5. TECHNICAL STACK MATRIX ================= */ }
          <section
            id="tech-stack"
            className="border-b border-slate-200 py-14 dark:border-slate-800 md:py-20"
          >
            <FadeInView>
              <h2 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-3xl">
                { lang === "en" ? "Technical Stack" : "Keahlian & Teknologi" }
              </h2>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
                { lang === "en"
                  ? "Grouped by engineering domain for fast capability scanning."
                  : "Dikelompokkan per domain teknis agar mudah dipindai." }
              </p>

              <FilterTabs
                items={ techCategories }
                active={ activeTechFilter }
                onChange={ setActiveTechFilter }
                layoutGroup="home-tech-filter"
                translateLabel={ translateLabel }
              />

              <div className="mt-8 divide-y divide-slate-200 border-y border-slate-200 dark:divide-slate-800 dark:border-slate-800">
                { visibleTechGroups.map( ( group ) => (
                  <div
                    key={ group.id }
                    className="grid grid-cols-1 gap-4 py-5 md:grid-cols-12 md:items-center break-inside-avoid"
                  >
                    <h3 className="text-sm font-semibold text-slate-900 dark:text-white md:col-span-4">
                      { translateLabel( group.kategori ) }
                    </h3>
                    <div className="flex flex-wrap gap-2 md:col-span-8">
                      { ( group.skills || [] ).map( ( skill ) => (
                        <motion.span
                          key={ skill.nama }
                          whileHover={ { y: -2 } }
                          transition={ CARD_SPRING }
                          className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-800 shadow-2xs dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200"
                        >
                          { skill.image && (
                            <Image
                              src={ skill.image }
                              alt=""
                              width={ 16 }
                              height={ 16 }
                              className="size-4 object-contain print:hidden"
                            />
                          ) }
                          <span>{ skill.nama }</span>
                        </motion.span>
                      ) ) }
                    </div>
                  </div>
                ) ) }
              </div>
            </FadeInView>
          </section>

          {/* ================= 6. CERTIFICATIONS ================= */ }
          <section
            id="certifications"
            className="border-b border-slate-200 py-14 dark:border-slate-800 md:py-20"
          >
            <FadeInView>
              <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <h2 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-3xl">
                    { t( "featuredCertifications" ) }
                  </h2>
                  <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
                    { lang === "en"
                      ? "Verified international, national (BNSP), and specialization credentials."
                      : "Sertifikasi internasional, nasional (BNSP), dan spesialisasi yang terverifikasi." }
                  </p>
                </div>
                <Link
                  href="/certifications"
                  className="inline-flex h-9 w-fit items-center gap-1.5 rounded-lg border border-slate-300 bg-white pl-3.5 pr-3 text-xs font-semibold text-slate-900 transition-colors duration-150 hover:border-blue-400 hover:text-blue-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:border-blue-500 dark:hover:text-blue-400 print:hidden"
                >
                  <span>
                    { t( "allCertifications" ) } ({ sertifikasi.length })
                  </span>
                  <ArrowUpRight className="size-3.5" strokeWidth={ 1.75 } />
                </Link>
              </div>

              <FilterTabs
                items={ CERT_CATEGORIES }
                active={ activeCertFilter }
                onChange={ setActiveCertFilter }
                layoutGroup="home-cert-filter"
                translateLabel={ translateLabel }
              />
            </FadeInView>

            { featuredCerts.length > 0 ? (
              <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 print:grid-cols-2">
                { featuredCerts.map( ( cert, idx ) => (
                  <FadeInView key={ cert.id } delay={ idx * 0.04 } className="h-full">
                    <InteractiveCard className="h-full">
                      <a
                        href={ cert.link }
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white p-2 shadow-[0_1px_2px_rgba(15,23,42,0.04),0_6px_20px_rgba(15,23,42,0.04)] dark:border-slate-800 dark:bg-slate-900 dark:shadow-[0_6px_24px_rgba(0,0,0,0.3)] break-inside-avoid"
                      >
                        <div className="relative flex aspect-[16/10] w-full items-center justify-center overflow-hidden rounded-lg bg-slate-100 outline-1 -outline-offset-1 outline-black/10 dark:bg-slate-800 dark:outline-white/10 print:hidden">
                          <CertificationThumbnail item={ cert } />
                        </div>
                        <div className="flex flex-1 flex-col p-3.5">
                          <div className="flex items-center justify-between gap-2 font-mono text-[11px] text-slate-500 dark:text-slate-400">
                            <span className="truncate">
                              { translateLabel( cert.kategori ) }
                            </span>
                            <span className="shrink-0 tabular-nums">{ cert.tahun }</span>
                          </div>
                          <h3 className="mt-2 line-clamp-2 text-sm font-semibold leading-snug text-slate-900 transition-colors duration-150 group-hover:text-blue-700 dark:text-white dark:group-hover:text-blue-400">
                            { cert.nama }
                          </h3>
                          <p className="mt-1 flex-1 text-xs text-slate-600 dark:text-slate-400">
                            { cert.penerbit }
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
              <div className="mt-8 rounded-2xl border border-dashed border-slate-300 bg-white p-8 text-center dark:border-slate-700 dark:bg-slate-900">
                <p className="text-sm text-slate-600 dark:text-slate-400">
                  { t( "certMissing" ) }
                </p>
              </div>
            ) }
          </section>

          {/* ================= 7. CONTACT ================= */ }
          <section id="contact" className="py-14 md:py-20 print:hidden">
            <FadeInView>
              <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
                <div className="lg:col-span-5">
                  <h2 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-3xl">
                    { t( "contactTitle" ) }
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400 sm:text-base">
                    { lang === "en"
                      ? "Open for Data Engineer, Machine Learning Engineer, and Data Analyst opportunities. Reach out directly or send a message here."
                      : "Terbuka untuk peluang Data Engineer, Machine Learning Engineer, dan Data Analyst. Hubungi langsung lewat kanal berikut atau kirim pesan." }
                  </p>

                  <div className="mt-6 space-y-3 text-sm">
                    <div className="flex items-center justify-between gap-2 rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 dark:border-slate-700 dark:bg-slate-900">
                      <a
                        href={ `mailto:${ profil.kontak.email }` }
                        className="flex min-w-0 items-center gap-2.5 truncate font-medium text-slate-900 hover:text-blue-700 dark:text-slate-100 dark:hover:text-blue-400"
                      >
                        <Mail className="size-4 shrink-0 text-slate-500 dark:text-slate-400" strokeWidth={ 1.75 } />
                        <span className="truncate">{ profil.kontak.email }</span>
                      </a>
                      <button
                        type="button"
                        onClick={ handleCopyEmail }
                        aria-label="Copy email address"
                        className="inline-flex h-8 shrink-0 items-center gap-1 rounded-lg border border-slate-300 bg-slate-50 px-2.5 font-mono text-xs font-medium text-slate-700 transition-colors duration-150 hover:border-blue-400 hover:text-blue-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:border-blue-500 dark:hover:text-blue-400"
                      >
                        { copiedEmail ? (
                          <>
                            <Check className="size-3.5 text-blue-700 dark:text-blue-400" strokeWidth={ 1.75 } />
                            <span>{ lang === "en" ? "Copied" : "Disalin" }</span>
                          </>
                        ) : (
                          <>
                            <Copy className="size-3.5" strokeWidth={ 1.75 } />
                            <span>{ lang === "en" ? "Copy" : "Salin" }</span>
                          </>
                        ) }
                      </button>
                    </div>

                    <a
                      href={ profil.kontak.whatsapp }
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between rounded-xl border border-slate-300 bg-white px-4 py-3 font-medium text-slate-900 transition-colors duration-150 hover:border-blue-400 hover:text-blue-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:border-blue-500 dark:hover:text-blue-400"
                    >
                      <span className="flex items-center gap-2.5">
                        <Phone className="size-4 text-slate-500 dark:text-slate-400" strokeWidth={ 1.75 } />
                        <span className="font-mono tabular-nums">+62 821 2507 6212</span>
                      </span>
                      <ArrowUpRight className="size-4 text-slate-500 dark:text-slate-400" strokeWidth={ 1.75 } />
                    </a>

                    <a
                      href={ profil.kontak.linkedin }
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between rounded-xl border border-slate-300 bg-white px-4 py-3 font-medium text-slate-900 transition-colors duration-150 hover:border-blue-400 hover:text-blue-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:border-blue-500 dark:hover:text-blue-400"
                    >
                      <span className="flex items-center gap-2.5">
                        <FaLinkedin className="size-4 text-slate-500 dark:text-slate-400" />
                        <span>linkedin.com/in/m-faris-akbar-</span>
                      </span>
                      <ArrowUpRight className="size-4 text-slate-500 dark:text-slate-400" strokeWidth={ 1.75 } />
                    </a>
                  </div>
                </div>

                <form
                  onSubmit={ handleSubmit }
                  className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs dark:border-slate-800 dark:bg-slate-900 lg:col-span-7"
                >
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-xs font-medium text-slate-800 dark:text-slate-200"
                      >
                        { t( "name" ) }
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        value={ formData.nama }
                        onChange={ ( e ) =>
                          setFormData( ( prev ) => ( { ...prev, nama: e.target.value } ) )
                        }
                        placeholder={ t( "namePlaceholder" ) }
                        className="mt-1.5 h-10 w-full rounded-lg border border-slate-300 bg-slate-50 px-3 text-sm text-slate-900 placeholder:text-slate-500 focus:border-blue-600 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100 dark:placeholder:text-slate-400 dark:focus:border-blue-400"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-xs font-medium text-slate-800 dark:text-slate-200"
                      >
                        { t( "email" ) }
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        value={ formData.email }
                        onChange={ ( e ) =>
                          setFormData( ( prev ) => ( { ...prev, email: e.target.value } ) )
                        }
                        placeholder={ t( "emailPlaceholder" ) }
                        className="mt-1.5 h-10 w-full rounded-lg border border-slate-300 bg-slate-50 px-3 text-sm text-slate-900 placeholder:text-slate-500 focus:border-blue-600 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100 dark:placeholder:text-slate-400 dark:focus:border-blue-400"
                      />
                    </div>
                  </div>

                  <div className="mt-4">
                    <label
                      htmlFor="contact-message"
                      className="block text-xs font-medium text-slate-800 dark:text-slate-200"
                    >
                      { t( "message" ) }
                    </label>
                    <textarea
                      id="contact-message"
                      rows={ 5 }
                      required
                      value={ formData.pesan }
                      onChange={ ( e ) =>
                        setFormData( ( prev ) => ( { ...prev, pesan: e.target.value } ) )
                      }
                      placeholder={ t( "messagePlaceholder" ) }
                      className="mt-1.5 w-full rounded-lg border border-slate-300 bg-slate-50 p-3 text-sm text-slate-900 placeholder:text-slate-500 focus:border-blue-600 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100 dark:placeholder:text-slate-400 dark:focus:border-blue-400"
                    />
                  </div>

                  <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <motion.button
                      type="submit"
                      disabled={ isSubmitting }
                      whileTap={ { scale: 0.98 } }
                      transition={ CARD_SPRING }
                      className="inline-flex h-10 items-center justify-center rounded-lg border border-blue-700 bg-blue-700 px-5 text-sm font-medium text-white hover:bg-blue-800 disabled:opacity-50 dark:border-blue-500 dark:bg-blue-600 dark:hover:bg-blue-500"
                    >
                      { isSubmitting
                        ? lang === "en"
                          ? "Sending..."
                          : "Mengirim..."
                        : t( "sendMessage" ) }
                    </motion.button>

                    { submitStatus === "success" && (
                      <p role="status" className="text-xs font-medium text-blue-700 dark:text-blue-400">
                        { t( "formSuccess" ) }
                      </p>
                    ) }
                    { submitStatus === "error" && (
                      <p role="alert" className="text-xs font-medium text-red-600 dark:text-red-400">
                        { t( "formError" ) }
                      </p>
                    ) }
                  </div>
                </form>
              </div>
            </FadeInView>
          </section>
        </div>
      </main>

      <footer className="border-t border-slate-200 bg-white py-8 dark:border-slate-800 dark:bg-slate-950 print:hidden">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-4 text-xs text-slate-500 dark:text-slate-400 sm:flex-row sm:px-6 lg:px-8">
          <p>
            &copy; { new Date().getFullYear() } { profil.nama }.
          </p>
          <p className="font-mono">Next.js · Tailwind CSS · Motion</p>
        </div>
      </footer>

      <ChatWidget />
    </div>
  );
}
