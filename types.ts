
export interface RiddleCard {
  id: string;
  question: string;
  answer: string;
  hint?: string;
  imageUrl?: string;
}

export enum AppStatus {
  IDLE = 'IDLE',
  LOADING = 'LOADING',
  ERROR = 'ERROR'
}
