export interface Message {
  id: string;
  text: string;
  sender: 'user' | 'bot';
  timestamp: Date;
}

export interface ResponseRule {
  pattern: string;
  responses: string[];
  keywords?: string[];
}