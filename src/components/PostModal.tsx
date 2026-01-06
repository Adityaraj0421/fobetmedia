"use client";
import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Heart, MessageCircle, Send, Bookmark, MoreHorizontal } from 'lucide-react';
import { useStore } from '@/lib/store';

export default function PostModal() {
    const { isModalOpen, selectedPost, closeModal } = useStore();

    if (!isModalOpen || !selectedPost) return null;

    return (
        <AnimatePresence>
            <div className="fixed inset-0 z-[100] flex items-center justify-center px-4 md:px-0">
                {/* Backdrop */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="absolute inset-0 bg-black/80 backdrop-blur-sm"
                    onClick={closeModal}
                />

                {/* Close Button Mobile */}
                <button className="absolute top-4 right-4 text-white z-[110] md:hidden" onClick={closeModal}>
                    <X size={30} />
                </button>

                {/* Modal Content - Simplified Image Only */}
                <motion.div
                    initial={{ scale: 0.9, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.9, opacity: 0 }}
                    className="relative z-[110] max-w-4xl w-full max-h-[90vh] flex items-center justify-center pointer-events-none"
                    onClick={(e) => e.stopPropagation()}
                >
                    {/* Close Button - Always visible */}
                    <button
                        className="absolute -top-12 right-0 text-white z-[120] pointer-events-auto bg-black/50 rounded-full p-2 hover:bg-black/80 transition-colors"
                        onClick={closeModal}
                    >
                        <X size={24} />
                    </button>

                    {/* Media */}
                    <div className="bg-transparent pointer-events-auto rounded-lg overflow-hidden shadow-2xl">
                        <img src={selectedPost.src} className="max-h-[85vh] max-w-full object-contain" />
                    </div>
                </motion.div>
            </div>
        </AnimatePresence>
    );
}
