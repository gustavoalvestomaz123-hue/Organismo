
import React from 'react';
import { motion } from 'framer-motion';
import { TRIVIA_FACTS } from '../constants';
import { Lightbulb } from 'lucide-react';

const TriviaSection: React.FC = () => {
  return (
    <section className="py-24 bg-zinc-950 overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="flex items-center gap-4 mb-12">
          <Lightbulb className="text-yellow-400 w-8 h-8" />
          <h2 className="text-3xl font-outfit font-bold">Sabia que...?</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {TRIVIA_FACTS.map((fact, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ rotate: 1 }}
              className="p-6 rounded-2xl bg-gradient-to-br from-white/5 to-transparent border border-white/10 hover:border-rose-500/30 transition-all flex flex-col justify-center"
            >
              <p className="text-gray-300 leading-relaxed text-sm md:text-base font-medium">
                "{fact}"
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TriviaSection;
