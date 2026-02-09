// Importing IconNames to keep them located in Icon component for easy maintenance
import { IconName } from '@/components/ui/Icon'

// Standard shape for any card on the site
export interface GridItem {
  title: string;
  description: string;
  icon?: IconName; 
}

// Extending GridItem for cards with a CTA button
export interface ClickableGridItem extends GridItem {
  ctaText?: string;
  ctaLink?: string;
}

export interface FeatureSection {
  title: string;
  subtitle?: string; 
  description: string;
  imageSrc: string; 
  orientation: 'left' | 'right';
  badge?: string;
  ctaText?: string;
  ctaLink?: string;
}

// General Page Content Structure
export interface PageContent {
  title: string;
  subtitle?: string;
  heroImage?: string;
  
  // Intro Section (The text centered below the hero)
  introTitle?: string;
  introDescription?: string;
  introCta?: string;
  introLink?: string;

  // Home Page Grids
  homeChallenges?: GridItem[];    
  clickableFeatures?: ClickableGridItem[]; 
  detailedFeatures?: GridItem[]; 

  // Industry Page Specifics
  industryChallenges?: GridItem[];
  
  // The Feature Sections (Image Text Overlays)
  features?: FeatureSection[]; 
}