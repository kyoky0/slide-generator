export type SlideStyle = 'business' | 'casual' | 'academic';

export interface Slide {
  title: string;
  content: string[];
  notes?: string;
}

export interface SlideRecord {
  id: string;
  topic: string;
  slide_count: number;
  style: SlideStyle;
  slides: Slide[];
  created_at: string;
}

export interface GenerateSlideInput {
  topic: string;
  slide_count: number;
  style: SlideStyle;
}

export interface ActionResult {
  success: boolean;
  data?: SlideRecord;
  error?: string;
}
