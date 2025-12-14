export interface MovieRecommendation {
  title: string;
  year: string;
  director: string;
  reasoning: string;
}

export interface UserPreferences {
  genres: string[];
  mood: string;
  era: string;
  specifics: string;
}

export enum AppMode {
  HOME = 'HOME',
  RECOMMENDATIONS = 'RECOMMENDATIONS',
  POSTER_EDITOR = 'POSTER_EDITOR'
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
  image?: string;
}
