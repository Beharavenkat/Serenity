import React from 'react';

export enum FrequencyType {
  PURE_TONE = 'PURE_TONE',
  BINAURAL_BEAT = 'BINAURAL_BEAT',
}

export interface FrequencyPreset {
  id: string;
  name: string;
  description: string;
  type: FrequencyType;
  baseFrequency: number; // Hz
  beatFrequency?: number; // Hz (for binaural)
  color: string;
  tags: string[];
}

export interface MoodCategory {
  id: string;
  label: string;
  icon: React.ReactNode;
  presets: string[]; // Array of Preset IDs
  gradient: string;
}

export interface GeminiRecommendation {
  suggestedPreset: FrequencyPreset;
  affirmation: string;
  reasoning: string;
}