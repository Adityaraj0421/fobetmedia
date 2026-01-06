"use client";
import { useStore } from "@/lib/store";
import { motion, AnimatePresence } from "framer-motion";
import { useEffect } from "react";

export default function Toast() {
    const { visible, message } = useStore((state) => state.toast);
    const hideToast = useStore((state) => state.hideToast);

    return (
        <AnimatePresence>
            {visible && (
                <motion.div
                    initial={{ y: -50, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: -50, opacity: 0 }}
                    className="fixed top-14 left-0 w-full flex justify-center z-[100] px-4"
                    onClick={hideToast}
                >
                    <div className="bg-[#262626] text-white px-4 py-3 rounded-xl shadow-lg flex items-center gap-3 border border-white/10 w-full max-w-sm">
                        <div className="w-8 h-8 rounded-full bg-ig-orange flex items-center justify-center text-xs">👀</div>
                        <div className="flex-1">
                            <p className="font-semibold text-sm">Opportunity</p>
                            <p className="text-xs text-neutral-300">{message}</p>
                        </div>
                        <span className="text-xs text-neutral-500">now</span>
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}
