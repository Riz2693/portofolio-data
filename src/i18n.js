"use client";

import
{
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useSyncExternalStore,
} from "react";

export const translations = {
  id: {
    back: "Kembali",
    projectNotFound: "Project Tidak Ditemukan",
    additionalInfo: "Informasi Tambahan",
    links: "Tautan Referensi",
    videos: "Video",
    notes: "Catatan",
    openVideo: "Buka video",
    projectExplanationTitle: "Penjelasan Project",
    problemStatementTitle: "Rumusan Masalah",
    resultsTitle: "Hasil Project",
    flowchartWorkflow: "Flowchart / Workflow",
    openLink: "Buka tautan",
    notAvailable: "Belum tersedia",
    noStructuredResults: "Tidak ada informasi hasil yang terstruktur.",
    noFlowchart: "Tidak ada gambar flowchart.",
    videoNotEmbeddable:
      "URL video belum mendukung embedding otomatis. Silakan buka lewat tautan di bawah.",
    toggleLanguage: "Ganti bahasa",
    navAbout: "Ringkasan",
    navExperience: "Pengalaman",
    navProject: "Project",
    navSkills: "Keahlian",
    navCertifications: "Sertifikasi",
    navContact: "Kontak",
    all: "Semua",
    prev: "Sebelumnya",
    next: "Berikutnya",
    viewDetail: "Lihat Detail",
    allProjects: "Semua Project",
    allCertifications: "Semua Sertifikasi",
    featuredProjects: "Project Pilihan",
    featuredCertifications: "Lisensi & Sertifikasi",
    downloadCv: "Unduh CV",
    profileSummaryMissing: "Belum ada data deskripsi profil.",
    projectMissing: "Belum ada project pada kategori ini.",
    certMissing: "Belum ada sertifikasi pada kategori ini.",
    contactTitle: "Diskusi Peluang & Kolaborasi",
    sendMessage: "Kirim Pesan",
    name: "Nama",
    email: "Email",
    message: "Pesan",
    namePlaceholder: "Nama lengkap atau perusahaan Anda",
    emailPlaceholder: "nama@perusahaan.com",
    messagePlaceholder: "Ceritakan posisi, proyek, atau pertanyaan Anda...",
    formSuccess: "Pesan berhasil dikirim. Terima kasih telah menghubungi saya.",
    formError: "Gagal mengirim pesan. Silakan coba lagi atau hubungi lewat email langsung.",
    chatGreeting:
      "Halo! Saya asisten AI untuk portofolio Faris. Tanyakan tentang pengalaman, project, tech stack, atau sertifikasi.",
    thinking: "Menyiapkan jawaban...",
  },
  en: {
    back: "Back",
    projectNotFound: "Project Not Found",
    additionalInfo: "Additional Information",
    links: "Reference Links",
    videos: "Videos",
    notes: "Notes",
    openVideo: "Open video",
    projectExplanationTitle: "Project Explanation",
    problemStatementTitle: "Problem Statement",
    resultsTitle: "Project Results",
    flowchartWorkflow: "Flowchart / Workflow",
    openLink: "Open link",
    notAvailable: "Not available",
    noStructuredResults: "No structured results available.",
    noFlowchart: "No flowchart image available.",
    videoNotEmbeddable:
      "Video URL cannot be embedded automatically. Please open the link below.",
    toggleLanguage: "Switch language",
    navAbout: "Overview",
    navExperience: "Experience",
    navProject: "Projects",
    navSkills: "Skills",
    navCertifications: "Certifications",
    navContact: "Contact",
    all: "All",
    prev: "Previous",
    next: "Next",
    viewDetail: "View Case Study",
    allProjects: "All Projects",
    allCertifications: "All Certifications",
    featuredProjects: "Selected Work",
    featuredCertifications: "Licenses & Certifications",
    downloadCv: "Download CV",
    profileSummaryMissing: "No profile summary available.",
    projectMissing: "No projects found in this category.",
    certMissing: "No certifications found in this category.",
    contactTitle: "Start a Conversation",
    sendMessage: "Send Message",
    name: "Name",
    email: "Email",
    message: "Message",
    namePlaceholder: "Your name or company",
    emailPlaceholder: "name@company.com",
    messagePlaceholder: "Share a role, project, or question...",
    formSuccess: "Message sent successfully. Thank you for reaching out.",
    formError: "Failed to send message. Please try again or email directly.",
    chatGreeting:
      "Hi! I am Faris's portfolio assistant. Ask about his experience, projects, tech stack, or certifications.",
    thinking: "Drafting reply...",
  },
};

const CATEGORY_LABELS = {
  Semua: { id: "Semua", en: "All" },
  "End-to-End Project": { id: "Project End-to-End", en: "End-to-End Project" },
  "Data Science": { id: "Data Science", en: "Data Science" },
  "Data Engineering": { id: "Data Engineering", en: "Data Engineering" },
  "Data Analysis": { id: "Analisis Data", en: "Data Analysis" },
  Dashboard: { id: "Dashboard", en: "Dashboard" },
  Publikasi: { id: "Publikasi", en: "Publications" },
  "ML/DL Model": { id: "Model ML/DL", en: "ML/DL Model" },
  "Web Development": { id: "Pengembangan Web", en: "Web Development" },
  "Mobile App": { id: "Aplikasi Mobile", en: "Mobile App" },
  "Web Katalog": { id: "Web Katalog", en: "Web Catalog" },
  "Bahasa Pemrograman": { id: "Bahasa Pemrograman", en: "Programming Languages" },
  "Data Science & Machine Learning": {
    id: "Data Science & Machine Learning",
    en: "Data Science & Machine Learning",
  },
  "AI & LLM Engineering": {
    id: "AI & LLM Engineering",
    en: "AI & LLM Engineering",
  },
  "BI & Analytics Tools": { id: "BI & Analitik", en: "BI & Analytics Tools" },
  "Data Engineering & Database": {
    id: "Data Engineering & Basis Data",
    en: "Data Engineering & Databases",
  },
  "Web & Backend Development": {
    id: "Pengembangan Web & Backend",
    en: "Web & Backend Development",
  },
  "Tools & Collaboration": {
    id: "Tools & Kolaborasi",
    en: "Tools & Collaboration",
  },
  "Sertifikat Internasional": {
    id: "Sertifikat Internasional",
    en: "International Certificates",
  },
  "Sertifikat Nasional": {
    id: "Sertifikat Nasional",
    en: "National Certificates",
  },
  "Sertifikat Course & Specialization": {
    id: "Course & Spesialisasi",
    en: "Course & Specialization",
  },
  "Sertifikat Kelulusan": {
    id: "Sertifikat Kelulusan",
    en: "Graduation Certificates",
  },
  Magang: { id: "Magang", en: "Internship" },
  Kontrak: { id: "Kontrak", en: "Contract" },
  "Paruh Waktu": { id: "Paruh Waktu", en: "Part-Time" },
  Kerja: { id: "Penuh Waktu", en: "Full-Time" },
};

const LANG_EVENT = "portfolio-lang-change";

const subscribeLang = ( onStoreChange ) =>
{
  if ( typeof window === "undefined" ) return () => { };
  window.addEventListener( "storage", onStoreChange );
  window.addEventListener( LANG_EVENT, onStoreChange );
  return () =>
  {
    window.removeEventListener( "storage", onStoreChange );
    window.removeEventListener( LANG_EVENT, onStoreChange );
  };
};

const getLangSnapshot = () =>
{
  if ( typeof window === "undefined" ) return "id";
  try
  {
    return localStorage.getItem( "lang" ) === "en" ? "en" : "id";
  } catch
  {
    return "id";
  }
};

const getLangServerSnapshot = () => "id";

const LanguageContext = createContext( null );

export function LanguageProvider ( { children } )
{
  const lang = useSyncExternalStore(
    subscribeLang,
    getLangSnapshot,
    getLangServerSnapshot,
  );

  useEffect( () =>
  {
    document.documentElement.lang = lang;
  }, [ lang ] );

  const switchLang = useCallback( ( nextLang ) =>
  {
    const normalized = nextLang === "en" ? "en" : "id";
    try
    {
      localStorage.setItem( "lang", normalized );
    } catch { }
    if ( typeof window !== "undefined" )
    {
      window.dispatchEvent( new Event( LANG_EVENT ) );
    }
  }, [] );

  const t = useCallback(
    ( key ) => ( translations[ lang ] && translations[ lang ][ key ] ) || translations.id[ key ] || key,
    [ lang ],
  );

  const translateLabel = useCallback(
    ( raw ) =>
    {
      if ( !raw ) return raw;
      const entry = CATEGORY_LABELS[ raw ];
      if ( !entry ) return raw;
      return entry[ lang ] || raw;
    },
    [ lang ],
  );

  const value = useMemo(
    () => ( { lang, setLang: switchLang, switchLang, t, translateLabel } ),
    [ lang, switchLang, t, translateLabel ],
  );

  return <LanguageContext.Provider value={ value }>{ children }</LanguageContext.Provider>;
}

export function useI18n ()
{
  const context = useContext( LanguageContext );
  if ( !context )
  {
    return {
      lang: "id",
      switchLang: () => { },
      setLang: () => { },
      t: ( key ) => translations.id[ key ] || key,
      translateLabel: ( raw ) => raw,
    };
  }
  return context;
}
