
import React from 'react';
import { Activity, Brain, Heart, ShieldCheck, Microscope, Zap, Bone, Wind, Droplets, Fingerprint, Eye, Utensils } from 'lucide-react';
import { SlideData, FeatureData } from './types';

export interface DetailedSystem {
  id: string;
  name: string;
  icon: React.ReactNode;
  summary: string;
  details: string[];
  trivia: string;
}

export const SLIDES: SlideData[] = [
  {
    id: 1,
    title: "O Centro de Comando",
    subtitle: "Explore a complexidade do Sistema Nervoso e como bilhões de neurônios ditam quem você é.",
    image: "https://images.unsplash.com/photo-1559757175-5700dde675bc?auto=format&fit=crop&q=80&w=1920",
    accent: "from-cyan-600 to-blue-700"
  },
  {
    id: 2,
    title: "A Rede da Vida",
    subtitle: "Milhares de quilômetros de vasos sanguíneos transportando oxigênio e energia para cada célula.",
    image: "https://images.unsplash.com/photo-1530026186672-2cd00ffc50fe?auto=format&fit=crop&q=80&w=1920",
    accent: "from-rose-600 to-red-800"
  },
  {
    id: 3,
    title: "O Mapa Genético",
    subtitle: "Decifre o código-fonte contido no DNA e entenda a base da hereditariedade e evolução.",
    image: "https://images.unsplash.com/photo-1530026405186-ed1f139313f8?auto=format&fit=crop&q=80&w=1920",
    accent: "from-emerald-600 to-teal-700"
  }
];

export const FEATURES: FeatureData[] = [
  {
    id: 1,
    title: "Homeostase",
    description: "O equilíbrio dinâmico que mantém o corpo estável mesmo sob estresse externo.",
    icon: <Activity className="w-6 h-6" />
  },
  {
    id: 2,
    title: "Neuroplasticidade",
    description: "A capacidade infinita dos neurônios de criar novas conexões e aprender.",
    icon: <Brain className="w-6 h-6" />
  },
  {
    id: 3,
    title: "Ciclo Cardíaco",
    description: "A sístole e diástole: o ritmo perfeito da bomba que nunca para.",
    icon: <Heart className="w-6 h-6" />
  },
  {
    id: 4,
    title: "Fagocitose",
    description: "Como as células de defesa literalmente 'comem' bactérias invasoras.",
    icon: <ShieldCheck className="w-6 h-6" />
  }
];

export const DETAILED_SYSTEMS: DetailedSystem[] = [
  {
    id: 'skeletal',
    name: 'Sistema Esquelético',
    icon: <Bone className="w-6 h-6" />,
    summary: 'A armadura interna composta por 206 ossos que nos dá forma e proteção.',
    details: [
      'O osso mais longo é o fêmur (coxa).',
      'O menor osso é o estribo (dentro do ouvido).',
      'Ossos são 5x mais fortes que o aço em peso igual.',
      'Bebês nascem com cerca de 300 ossos (alguns se fundem).'
    ],
    trivia: 'Seu esqueleto se regenera completamente a cada 10 anos!'
  },
  {
    id: 'digestive',
    name: 'Sistema Digestório',
    icon: <Utensils className="w-6 h-6" />,
    summary: 'Um tubo complexo de 9 metros que extrai combustível de tudo o que comemos.',
    details: [
      'O ácido estomacal (pH 1.5) pode dissolver lâminas de barbear.',
      'O intestino delgado tem a área de uma quadra de tênis.',
      'Produzimos cerca de 1,5 litros de saliva por dia.',
      'O fígado realiza mais de 500 funções químicas diferentes.'
    ],
    trivia: 'A digestão começa no cérebro, só de olhar para a comida!'
  },
  {
    id: 'respiratory',
    name: 'Sistema Respiratório',
    icon: <Wind className="w-6 h-6" />,
    summary: 'A interface de troca gasosa que alimenta nossas células com oxigênio vital.',
    details: [
      'Os pulmões têm 300 milhões de alvéolos para troca gasosa.',
      'Respiramos cerca de 11.000 litros de ar por dia.',
      'O pulmão direito é maior que o esquerdo (para dar espaço ao coração).',
      'Um espirro pode atingir a velocidade de 160 km/h.'
    ],
    trivia: 'A superfície total dos pulmões é quase o tamanho de meio estádio.'
  },
  {
    id: 'sensory',
    name: 'Órgãos dos Sentidos',
    icon: <Eye className="w-6 h-6" />,
    summary: 'As janelas do cérebro para o mundo exterior e interior.',
    details: [
      'O olho humano pode distinguir 10 milhões de cores.',
      'A córnea é o único tecido humano sem vasos sanguíneos.',
      'O nariz pode identificar até 1 trilhão de odores diferentes.',
      'A pele é o maior órgão, pesando cerca de 4kg em adultos.'
    ],
    trivia: 'Seus ouvidos nunca param de crescer durante toda a vida!'
  }
];

export const TRIVIA_FACTS = [
  "O coração humano bombeia sangue com pressão suficiente para esguichar a 9 metros.",
  "Humanos são os únicos animais conhecidos por terem queixos.",
  "Se desenrolássemos o DNA de todas as suas células, ele chegaria a Plutão e voltaria.",
  "O cérebro consome 20% de todo o oxigênio e calorias do corpo.",
  "Temos mais bactérias no corpo do que células humanas.",
  "As impressões digitais da língua são únicas, assim como as dos dedos.",
  "O ácido do estômago se renova totalmente a cada 4 dias.",
  "Um fio de cabelo pode aguentar o peso de uma maçã pequena."
];
