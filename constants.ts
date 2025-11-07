import { CaptionStyle } from './types';

export const CAPTION_STYLES = [
  { value: CaptionStyle.DESCRIPTIVE, label: 'Descriptive' },
  { value: CaptionStyle.WITTY, label: 'Witty' },
  { value: CaptionStyle.INSPIRATIONAL, label: 'Inspirational' },
  { value: CaptionStyle.POETIC, label: 'Poetic' },
  { value: CaptionStyle.INSTAGRAM, label: 'Instagram' },
];

export const STYLE_PROMPTS: Record<CaptionStyle, string> = {
  [CaptionStyle.DESCRIPTIVE]: 'Generate a single, clear, and descriptive caption for this image. Keep it concise and informative, between 10 to 20 words.',
  [CaptionStyle.WITTY]: 'Generate a single, short, and witty caption for this image. Make it clever and humorous. It should not be more than 15 words.',
  [CaptionStyle.INSPIRATIONAL]: 'Generate a single, uplifting and inspirational caption for this image. It should evoke a positive feeling. Keep it between 10 and 25 words.',
  [CaptionStyle.POETIC]: 'Generate a single, short and poetic caption for this image. Use evocative language. It should be concise, around 10 to 20 words.',
  [CaptionStyle.INSTAGRAM]: 'Generate a single, engaging Instagram caption for this image. It should be friendly and include 2-3 relevant hashtags at the end. Keep the caption text between 15 and 30 words.',
};