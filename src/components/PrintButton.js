"use client";

import { useReactToPrint } from "react-to-print";
import { Printer } from "lucide-react";
import { motion } from "motion/react";
import { CARD_SPRING } from "./MotionPrimitives";

export default function PrintButton ( { contentRef, label = "Save as PDF" } )
{
    const handlePrint = useReactToPrint( {
        contentRef,
        documentTitle: "Portfolio - Muhammad Faris Akbar",
    } );

    return (
        <motion.button
            type="button"
            onClick={ handlePrint }
            whileTap={ { scale: 0.98 } }
            transition={ CARD_SPRING }
            className="inline-flex h-10 items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white pl-3.5 pr-4 text-sm font-medium text-slate-900 shadow-xs hover:border-slate-400 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:border-slate-600 dark:hover:bg-slate-800"
        >
            <Printer className="size-4 text-slate-500 dark:text-slate-400" strokeWidth={ 1.75 } />
            <span>{ label }</span>
        </motion.button>
    );
}
