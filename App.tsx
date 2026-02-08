
import React, { useEffect } from 'react';
import Navbar from './components/Navbar';
import HeroSlider from './components/HeroSlider';
import FeatureGrid from './components/FeatureGrid';
import DetailedSystems from './components/DetailedSystems';
import TriviaSection from './components/TriviaSection';
import Footer from './components/Footer';
import { motion } from 'framer-motion';

const App: React.FC = () => {
  useEffect(() => {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const href = this.getAttribute('href');
        if (href) {
          const target = document.querySelector(href);
          target?.scrollIntoView({
            behavior: 'smooth'
          });
        }
      });
    });
  }, []);

  return (
    <div className="min-h-screen selection:bg-rose-500/30 bg-black text-white">
      <Navbar />
      
      <main>
        {/* Intro Visual */}
        <HeroSlider />

        {/* Pilares Básicos */}
        <FeatureGrid />

        {/* Mural de Curiosidades (Fatos rápidos para prender a atenção) */}
        <TriviaSection />

        {/* Exploração Detalhada (O "Tudo sobre o organismo") */}
        <DetailedSystems />

        {/* Section: CTA / Banner Bio */}
        <section className="py-24 bg-black overflow-hidden relative">
          <div className="absolute inset-0 bg-rose-600/5" />
          <div className="container mx-auto px-6 relative z-10">
            <div className="p-12 md:p-24 rounded-[3rem] bg-gradient-to-br from-rose-950/40 to-black border border-white/10 text-center">
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                viewport={{ once: true }}
              >
                <h2 className="text-4xl md:text-7xl font-outfit font-extrabold mb-8 bg-clip-text text-transparent bg-gradient-to-r from-white via-rose-200 to-rose-500">
                  Pronto para decifrar sua<br />própria biologia?
                </h2>
                <p className="text-xl text-gray-400 mb-12 max-w-2xl mx-auto">
                  Entender como cada detalhe inútil ou essencial funciona é a chave para o autoconhecimento e longevidade.
                </p>
                <div className="flex flex-wrap justify-center gap-6">
                  <motion.button
                    whileHover={{ scale: 1.05, boxShadow: '0 0 40px rgba(225, 29, 72, 0.4)' }}
                    whileTap={{ scale: 0.95 }}
                    className="px-12 py-5 bg-rose-600 text-white font-extrabold rounded-full text-lg shadow-lg shadow-rose-600/20"
                  >
                    Iniciar Estudo Avançado
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.05, backgroundColor: 'rgba(255,255,255,0.05)' }}
                    whileTap={{ scale: 0.95 }}
                    className="px-12 py-5 border border-white/20 text-white font-extrabold rounded-full text-lg"
                  >
                    Atlas 3D Completo
                  </motion.button>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Section: Extra Content Bio */}
        <section className="py-32 bg-zinc-950">
          <div className="container mx-auto px-6 grid md:grid-cols-2 gap-24 items-center">
            <motion.div
              initial={{ x: -50, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              viewport={{ once: true }}
            >
              <h3 className="text-rose-500 font-bold tracking-widest uppercase mb-4">Sinergia Biológica</h3>
              <h2 className="text-5xl font-outfit font-bold mb-8 leading-tight">Uma Máquina<br />em Harmonia</h2>
              <p className="text-gray-400 text-lg leading-relaxed mb-8">
                Do DNA no seu núcleo celular até a biomecânica das suas articulações, cada detalhe foi otimizado por milhões de anos. Explore os processos químicos que ocorrem agora mesmo dentro de você.
              </p>
              <ul className="space-y-4">
                {[
                  'Ciclo de Krebs e Produção de Energia',
                  'Fisiologia da Contração Muscular',
                  'Transmissão Sináptica Veloz',
                  'Regulação de Líquidos e Eletrólitos'
                ].map((item) => (
                  <li key={item} className="flex items-center gap-4 text-gray-200 font-medium">
                    <div className="w-6 h-6 rounded-full bg-rose-500/20 flex items-center justify-center text-rose-500 text-xs font-bold border border-rose-500/30">✓</div>
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>
            
            <motion.div
              initial={{ x: 50, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="aspect-square rounded-[4rem] overflow-hidden border border-white/10 shadow-2xl">
                 <img src="https://images.unsplash.com/photo-1576086213369-97a306d36557?auto=format&fit=crop&q=80&w=1000" alt="Medicina Moderna" className="w-full h-full object-cover" />
              </div>
              <div className="absolute -bottom-10 -left-10 p-8 bg-rose-900/20 backdrop-blur-3xl border border-white/10 rounded-3xl hidden lg:block">
                 <p className="text-3xl font-outfit font-black text-rose-500 mb-1">37.2T</p>
                 <p className="text-gray-400">Células Trabalhando</p>
              </div>
            </motion.div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default App;
