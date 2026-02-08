
import React from 'react';
import { motion } from 'framer-motion';
import { DETAILED_SYSTEMS } from '../constants';

const DetailedSystems: React.FC = () => {
  return (
    <section className="py-32 bg-black relative">
      <div className="container mx-auto px-6">
        <div className="mb-20">
          <motion.span 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-rose-500 font-bold tracking-widest uppercase text-sm"
          >
            Anatomia Profunda
          </motion.span>
          <h2 className="text-4xl md:text-6xl font-outfit font-bold mt-4">Exploração Sistêmica</h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {DETAILED_SYSTEMS.map((system, idx) => (
            <motion.div
              key={system.id}
              initial={{ opacity: 0, x: idx % 2 === 0 ? -30 : 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-white/[0.02] border border-white/10 rounded-[2.5rem] p-8 md:p-12 hover:bg-white/[0.04] transition-all group"
            >
              <div className="flex items-start gap-6 mb-8">
                <div className="w-16 h-16 rounded-2xl bg-rose-500/20 flex items-center justify-center text-rose-500 flex-shrink-0 group-hover:scale-110 transition-transform">
                  {system.icon}
                </div>
                <div>
                  <h3 className="text-3xl font-outfit font-bold mb-2">{system.name}</h3>
                  <p className="text-gray-400 text-lg leading-relaxed">{system.summary}</p>
                </div>
              </div>

              <div className="space-y-4 mb-8">
                {system.details.map((detail, i) => (
                  <div key={i} className="flex items-center gap-3 text-gray-300">
                    <div className="w-1.5 h-1.5 rounded-full bg-rose-500" />
                    <p>{detail}</p>
                  </div>
                ))}
              </div>

              <div className="mt-auto pt-8 border-t border-white/5">
                <p className="text-sm font-medium text-rose-400 italic">
                  Curiosidade: {system.trivia}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default DetailedSystems;
