export interface Feature {
  id: string;
  title: string;
  description: string;
  iconName: string; // Used to look up the Lucide icon dynamically
  category: 'core' | 'community' | 'monetization' | 'utility';
}

export interface Gift {
  id: string;
  name: string;
  coins: number;
  icon: string;
  animationType: 'rose' | 'heart' | 'crown' | 'car' | 'yacht' | 'castle' | 'sunrise' | 'universe';
  rarity: 'common' | 'rare' | 'epic' | 'legendary';
  description: string;
}

export interface RoadmapItem {
  id: string;
  phase: string;
  title: string;
  description: string;
  status: 'completed' | 'in-progress' | 'future';
  date: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: string;
}

export interface StreamEvent {
  id: string;
  sender: string;
  action: string;
  detail?: string;
  avatar: string;
}
