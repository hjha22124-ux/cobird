export type Message = {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  fileInfo?: {
      name: string;
      size: number;
  }
};
