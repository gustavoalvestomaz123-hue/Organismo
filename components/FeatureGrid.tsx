
import React from 'react';
import { motion } from 'framer-motion';
import { FEATURES } from '../constants';

const FeatureGrid: React.FC = () => {
  return (
    <section id="features" className="py-32 bg-zinc-950 relative overflow-hidden">
      {/* Glow Effects */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[500px] bg-rose-500/10 blur-[120px] rounded-full" />
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-24">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-6xl font-outfit font-bold mb-6"
          >
            Os Pilares da Vida
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-gray-400 text-xl max-w-2xl mx-auto"
          >
            Mergulhe nos fundamentos biológicos que tornam a existência humana uma obra-prima da evolução.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {FEATURES.map((feature, index) => (
            <motion.div
              key={feature.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              className="p-10 rounded-3xl bg-white/[0.03] border border-white/10 hover:border-rose-500/50 transition-all group"
            >
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-rose-500/20 to-red-600/20 flex items-center justify-center mb-8 border border-white/5 group-hover:scale-110 transition-transform">
                <div className="text-rose-400">
                  {feature.icon}
                </div>
              </div>
              <h3 className="text-2xl font-outfit font-bold mb-4 group-hover:text-rose-400 transition-colors">
                {feature.title}
              </h3>
              <p className="text-gray-400 leading-relaxed text-lg">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeatureGrid;
