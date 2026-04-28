// ====== AUTEURS ======
export interface Author {
  name: string;
  role?: string;
  github?: string;
  linkedin?: string;
}

// ====== NAVIGATION ======
export interface NavItem {
  label: string;
  targetId: string; // id d’un bloc ou d’une section
}

// ====== LANGUES ======
export interface Language {
  code: string;       // ex: "fr", "en"
  label: string;      // ex: "Français"
  default?: boolean;
}

// ====== PROJET (optionnel - portfolio) ======
export interface Project {
  id: string;
  title: string;
  description: string;
  image?: string;
  tags?: string[];
  github?: string;
  demo?: string;
  date?: string;
  featured?: boolean;
}

// ====== CONTENU PEDAGOGIQUE ======
export interface ResearchItem {
  title: string;
  content: string[];
}

// ====== EXERCICE ======
export interface Exercise {
  id: string;
  title: string;
  description: string[];

  features?: string[];

  preview?: {
    html?: string;
    css?: string;
    js?: string;
  };
}

// ====== BLOC (chapitre) ======
export interface Block {
  id: string;
  title: string;

  research: ResearchItem[];

  exercises: Exercise[];
}

// ====== THEME ======
export interface ThemeConfig {
  primaryColor?: string;
  darkMode?: boolean;
}

// ====== RESEAUX ======
export interface SocialLinks {
  github?: string;
  linkedin?: string;
  twitter?: string;
}

// ====== CONFIG GLOBALE ======
export interface SiteConfig {
  siteName: string;
  description?: string;

  authors: Author[];

  navigation: NavItem[];

  languages?: Language[];

  // 👉 coeur de ton projet
  blocks: Block[];

  // optionnel (si tu veux aussi un portfolio)
  projects?: Project[];

  theme?: ThemeConfig;

  social?: SocialLinks;
}