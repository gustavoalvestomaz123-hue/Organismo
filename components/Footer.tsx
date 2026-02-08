
import React from 'react';
import { Activity, Twitter, Github, Linkedin, Instagram } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-black border-t border-white/10 pt-24 pb-12">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 md:col-span-1">
            <div className="flex items-center gap-2 mb-8">
              <div className="w-10 h-10 rounded-xl bg-rose-600 flex items-center justify-center shadow-lg shadow-rose-600/20">
                <Activity className="text-white w-6 h-6" />
              </div>
              <span className="text-2xl font-outfit font-bold">BioCore</span>
            </div>
            <p className="text-gray-400 leading-relaxed mb-8">
              Sua enciclopédia visual definitiva sobre o funcionamento do organismo humano. Ciência e design unidos para o aprendizado.
            </p>
            <div className="flex gap-4">
              <a href="#" className="p-2 rounded-full bg-white/5 hover:bg-rose-500/20 text-gray-400 hover:text-rose-500 transition-all"><Twitter className="w-5 h-5" /></a>
              <a href="#" className="p-2 rounded-full bg-white/5 hover:bg-rose-500/20 text-gray-400 hover:text-rose-500 transition-all"><Github className="w-5 h-5" /></a>
              <a href="#" className="p-2 rounded-full bg-white/5 hover:bg-rose-500/20 text-gray-400 hover:text-rose-500 transition-all"><Linkedin className="w-5 h-5" /></a>
              <a href="#" className="p-2 rounded-full bg-white/5 hover:bg-rose-500/20 text-gray-400 hover:text-rose-500 transition-all"><Instagram className="w-5 h-5" /></a>
            </div>
          </div>
          
          <div>
            <h4 className="text-white font-bold mb-8">Conteúdo</h4>
            <ul className="flex flex-col gap-4 text-gray-400">
              <li><a href="#" className="hover:text-white transition-colors">Anatomia Geral</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Fisiologia Humana</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Neurociência</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Genética</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-8">Ferramentas</h4>
            <ul className="flex flex-col gap-4 text-gray-400">
              <li><a href="#" className="hover:text-white transition-colors">Atlas 3D Interativo</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Quizzes e Flashcards</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Biblioteca de Imagens</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Simuladores</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-8">Newsletter Científica</h4>
            <p className="text-gray-400 mb-4">Receba curiosidades e descobertas semanais.</p>
            <div className="flex gap-2">
              <input 
                type="email" 
                placeholder="Seu e-mail" 
                className="bg-white/5 border border-white/10 rounded-xl px-4 py-2 w-full focus:outline-none focus:border-rose-500 transition-colors"
              />
              <button className="bg-rose-600 text-white font-bold px-6 py-2 rounded-xl hover:bg-rose-500 transition-all">OK</button>
            </div>
          </div>
        </div>
        
        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-500">
          <p>© 2024 BioCore Educacional. Explorando a essência da vida.</p>
          <div className="flex gap-8">
            <a href="#" className="hover:text-white transition-colors">Fontes Científicas</a>
            <a href="#" className="hover:text-white transition-colors">Privacidade</a>
            <a href="#" className="hover:text-white transition-colors">Termos</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
