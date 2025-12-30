
export enum ExamType {
  PTE = 'PTE',
  IELTS = 'IELTS',
  DUOLINGO = 'DUOLINGO',
  CELPIP = 'CELPIP'
}

export type AppRoute = 'home' | 'mock-tests' | 'pricing' | 'institutions' | 'active-test';

export interface Question {
  id: string;
  type: 'multiple_choice' | 'essay' | 'short_answer' | 'fill_blanks';
  questionText: string;
  context?: string; // For reading passages
  options?: string[];
  correctAnswer?: string;
}

export interface GradingResult {
  score: number;
  feedback: string;
  suggestedImprovement: string;
  criteriaScores?: {
    grammar: number;
    vocabulary: number;
    coherence: number;
  };
}

export interface PricingPlan {
  name: string;
  price: string;
  features: string[];
  recommended?: boolean;
  color: string;
}

// Fixed missing interface for ExamCard component props
export interface ExamCardProps {
  type: ExamType;
  title: string;
  description: string;
  colorClass: string;
  iconColorClass: string;
  onClick: (type: ExamType) => void;
}
