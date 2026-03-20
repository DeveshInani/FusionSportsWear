import React from 'react';
import { motion } from 'framer-motion';
import { Construction, ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';

export const UnderConstruction = ({ title }) => {
    return (
        <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center p-6 text-center">
            <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                className="w-24 h-24 bg-sky-blue-light text-sky-blue-dark rounded-3xl flex items-center justify-center mb-8 shadow-xl shadow-sky-blue/20"
            >
                <Construction className="w-12 h-12" />
            </motion.div>

            <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="text-4xl font-bold font-heading text-coffee-dark mb-4"
            >
                {title || 'Under Construction'}
            </motion.h1>

            <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="text-gray-500 max-w-md mb-12 leading-relaxed"
            >
                We are currently building this administrative module to streamline our enterprise operations. This feature will be available in the upcoming release.
            </motion.p>

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
            >
                <Link
                    to="/"
                    className="inline-flex items-center gap-2 px-8 py-4 bg-coffee-dark text-white font-bold rounded-2xl hover:bg-sky-blue-dark transition-all"
                >
                    <ArrowLeft className="w-5 h-5" /> Back to Safety
                </Link>
            </motion.div>

            <div className="absolute inset-x-0 bottom-12 flex justify-center gap-12 opacity-30">
                <div className="h-0.5 w-12 bg-gray-300" />
                <div className="h-0.5 w-12 bg-gray-300" />
                <div className="h-0.5 w-12 bg-gray-300" />
            </div>
        </div>
    );
};
