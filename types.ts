// Import React to resolve the missing 'React' namespace error
import React from 'react';

export interface SlideData {
  id: number;
  title: string;
  subtitle: string;
  image: string;
  accent: string;
}

export interface FeatureData {
  id: number;
  title: string;
  description: string;
  icon: React.ReactNode;
}