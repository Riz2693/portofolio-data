"use client";

import { useState, useRef, useEffect } from "react";
import { MessageSquare, X, Send, Loader2 } from "lucide-react";
import ReactMarkdown from "react-markdown";
import { AnimatePresence, motion } from "motion/react";
import { useI18n } from "../i18n";
import { CARD_SPRING, EASE_OUT_EXPO } from "./MotionPrimitives";

export default function ChatWidget ()
{
    const { t, lang } = useI18n();
    const [ isOpen, setIsOpen ] = useState( false );
    const [ messages, setMessages ] = useState( [
        { text: "", isBot: true, isGreeting: true },
    ] );
    const [ input, setInput ] = useState( "" );
    const [ isLoading, setIsLoading ] = useState( false );
    const messagesEndRef = useRef( null );

    useEffect( () =>
    {
        if ( isOpen )
        {
            messagesEndRef.current?.scrollIntoView( { behavior: "smooth" } );
        }
    }, [ messages, isOpen ] );

    const quickPrompts =
        lang === "en"
            ? [ "Summarize Faris's data stack", "Highlight top ML & research projects" ]
            : [ "Ringkas pengalaman data & ML Faris", "Project & publikasi terbaik" ];

    const sendMessage = async ( textToSend ) =>
    {
        const trimmed = textToSend.trim();
        if ( !trimmed || isLoading ) return;

        const userMessage = { text: trimmed, isBot: false };
        const nextHistory = [ ...messages, userMessage ];
        setMessages( nextHistory );
        setInput( "" );
        setIsLoading( true );

        try
        {
            const historyForAI = nextHistory.slice( 1, -1 );
            const response = await fetch( "/api/chat", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify( {
                    message: trimmed,
                    history: historyForAI,
                } ),
            } );
            const data = await response.json();
            setMessages( ( prev ) => [ ...prev, { text: data.reply, isBot: true } ] );
        } catch
        {
            setMessages( ( prev ) => [
                ...prev,
                {
                    text:
                        lang === "en"
                            ? "Connection error. Please try again in a moment."
                            : "Terjadi gangguan koneksi. Silakan coba beberapa saat lagi.",
                    isBot: true,
                },
            ] );
        } finally
        {
            setIsLoading( false );
        }
    };

    const handleSubmit = ( e ) =>
    {
        e.preventDefault();
        sendMessage( input );
    };

    return (
        <div
            className="fixed z-50 flex flex-col items-end print:hidden"
            style={ {
                right: "max(1rem, env(safe-area-inset-right))",
                bottom: "max(1rem, env(safe-area-inset-bottom))",
            } }
        >
            <AnimatePresence>
                { isOpen && (
                    <motion.section
                        aria-label={ lang === "en" ? "Portfolio AI Assistant" : "Asisten AI Portofolio" }
                        initial={ { opacity: 0, y: 12, scale: 0.96 } }
                        animate={ { opacity: 1, y: 0, scale: 1 } }
                        exit={ { opacity: 0, y: 10, scale: 0.96 } }
                        transition={ { duration: 0.22, ease: EASE_OUT_EXPO } }
                        className="mb-3 flex h-[min(400px,calc(100dvh-6rem))] w-[min(320px,calc(100vw-2rem))] flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[0_8px_30px_rgba(15,23,42,0.14)] dark:border-slate-700 dark:bg-slate-950 dark:shadow-[0_12px_36px_rgba(0,0,0,0.65)]"
                    >
                        {/* Header Solid */ }
                        <div className="flex items-center justify-between border-b border-slate-200 bg-white px-3.5 py-2.5 dark:border-slate-800 dark:bg-slate-950">
                            <div>
                                <h2 className="text-xs font-semibold text-slate-900 dark:text-slate-100">
                                    { lang === "en" ? "Ask about Faris" : "Tanya soal Faris" }
                                </h2>
                                <p className="text-[11px] text-slate-500 dark:text-slate-400">
                                    { lang === "en"
                                        ? "Grounded in this portfolio data"
                                        : "Berdasarkan data portofolio" }
                                </p>
                            </div>
                            <button
                                type="button"
                                onClick={ () => setIsOpen( false ) }
                                aria-label={ lang === "en" ? "Close assistant" : "Tutup asisten" }
                                className="inline-flex size-7 items-center justify-center rounded-lg border border-slate-200 bg-slate-50 text-slate-600 transition-colors duration-150 hover:bg-slate-100 hover:text-slate-900 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white"
                            >
                                <X className="size-3.5" strokeWidth={ 1.75 } />
                            </button>
                        </div>

                        {/* Area Pesan Solid + Overscroll Contain */ }
                        <div className="flex-1 space-y-2.5 overflow-y-auto overscroll-contain bg-slate-50 p-3 dark:bg-slate-900">
                            { messages.map( ( msg, idx ) => (
                                <div
                                    key={ idx }
                                    className={ `flex ${ msg.isBot ? "justify-start" : "justify-end" }` }
                                >
                                    <div
                                        className={ `max-w-[88%] rounded-xl px-3 py-2 text-xs leading-relaxed ${ msg.isBot
                                            ? "border border-slate-200 bg-white text-slate-800 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-200"
                                            : "bg-blue-700 text-white dark:bg-blue-600"
                                            }` }
                                    >
                                        { msg.isBot ? (
                                            <div className="prose prose-xs dark:prose-invert max-w-none prose-p:my-1 prose-ul:my-1">
                                                <ReactMarkdown
                                                    components={ {
                                                        a: ( { ...props } ) => (
                                                            <a
                                                                { ...props }
                                                                target="_blank"
                                                                rel="noopener noreferrer"
                                                                className="text-blue-700 underline underline-offset-2 dark:text-blue-400"
                                                            />
                                                        ),
                                                    } }
                                                >
                                                    { msg.isGreeting ? t( "chatGreeting" ) : msg.text }
                                                </ReactMarkdown>
                                            </div>
                                        ) : (
                                            <p className="whitespace-pre-wrap">{ msg.text }</p>
                                        ) }
                                    </div>
                                </div>
                            ) ) }

                            { messages.length === 1 && !isLoading && (
                                <div className="flex flex-wrap gap-1.5 pt-1">
                                    { quickPrompts.map( ( prompt ) => (
                                        <button
                                            key={ prompt }
                                            type="button"
                                            onClick={ () => sendMessage( prompt ) }
                                            className="rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-left text-[11px] font-medium text-slate-700 transition-colors duration-150 hover:border-blue-400 hover:text-blue-700 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-300 dark:hover:border-blue-500 dark:hover:text-blue-400"
                                        >
                                            { prompt }
                                        </button>
                                    ) ) }
                                </div>
                            ) }

                            { isLoading && (
                                <div className="flex justify-start">
                                    <div className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2 text-[11px] text-slate-600 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-400">
                                        <Loader2 className="size-3.5 animate-spin text-blue-600 dark:text-blue-400" />
                                        <span>{ t( "thinking" ) }</span>
                                    </div>
                                </div>
                            ) }
                            <div ref={ messagesEndRef } />
                        </div>

                        {/* Input Bar Solid */ }
                        <form
                            onSubmit={ handleSubmit }
                            className="flex items-center gap-2 border-t border-slate-200 bg-white p-2.5 dark:border-slate-800 dark:bg-slate-950"
                        >
                            <input
                                type="text"
                                value={ input }
                                onChange={ ( e ) => setInput( e.target.value ) }
                                placeholder={ lang === "en" ? "Ask a question..." : "Tulis pertanyaan..." }
                                disabled={ isLoading }
                                className="h-9 flex-1 rounded-lg border border-slate-300 bg-slate-50 px-3 text-xs text-slate-900 placeholder:text-slate-500 focus:border-blue-600 focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:placeholder:text-slate-400 dark:focus:border-blue-400"
                            />
                            <button
                                type="submit"
                                disabled={ isLoading || !input.trim() }
                                aria-label={ lang === "en" ? "Send question" : "Kirim pertanyaan" }
                                className="inline-flex size-9 shrink-0 items-center justify-center rounded-lg border border-blue-700 bg-blue-700 text-white transition-opacity duration-150 hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-40 dark:border-blue-500 dark:bg-blue-600"
                            >
                                <Send className="size-3.5" strokeWidth={ 1.75 } />
                            </button>
                        </form>
                    </motion.section>
                ) }
            </AnimatePresence>

            {/* Trigger Button Solid */ }
            <motion.button
                type="button"
                onClick={ () => setIsOpen( ( prev ) => !prev ) }
                whileHover={ { scale: 1.03 } }
                whileTap={ { scale: 0.96 } }
                transition={ CARD_SPRING }
                aria-label={ isOpen ? "Close AI assistant" : "Open AI assistant" }
                className="inline-flex h-10 items-center gap-2 rounded-full border border-slate-700 bg-slate-900 pl-3.5 pr-4 text-xs font-semibold text-white shadow-lg dark:border-slate-200 dark:bg-white dark:text-slate-950"
            >
                { isOpen ? (
                    <X className="size-4" strokeWidth={ 1.75 } />
                ) : (
                    <MessageSquare className="size-4" strokeWidth={ 1.75 } />
                ) }
                <span>
                    { isOpen
                        ? lang === "en"
                            ? "Close"
                            : "Tutup"
                        : lang === "en"
                            ? "Ask AI"
                            : "Tanya AI" }
                </span>
            </motion.button>
        </div>
    );
}
