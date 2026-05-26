export interface NewsArticle {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  imageUrl: string;
  category: 'match_preview' | 'news' | 'injury' | 'transfer' | 'analysis';
  date: string;
  author: string;
  relatedTeamId?: string;
  relatedMatchId?: string;
  trending: boolean;
}
