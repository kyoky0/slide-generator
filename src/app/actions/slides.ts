'use server';

import { revalidatePath } from 'next/cache';
import { createClient } from '@/lib/supabase/server';
import { generateSlides } from '@/lib/dummy/slideGenerator';
import { ActionResult, GenerateSlideInput, SlideStyle } from '@/lib/types';

export async function generateAndSaveSlides(
  formData: FormData
): Promise<ActionResult> {
  const topic = formData.get('topic') as string;
  const slideCount = parseInt(formData.get('slide_count') as string, 10);
  const style = formData.get('style') as SlideStyle;

  if (!topic || !topic.trim()) {
    return { success: false, error: 'トピックを入力してください' };
  }
  if (isNaN(slideCount) || slideCount < 3 || slideCount > 10) {
    return { success: false, error: 'スライド枚数は3〜10枚で指定してください' };
  }
  if (!['business', 'casual', 'academic'].includes(style)) {
    return { success: false, error: '無効なスタイルです' };
  }

  const input: GenerateSlideInput = {
    topic: topic.trim(),
    slide_count: slideCount,
    style,
  };

  const slides = await generateSlides(input);

  const supabase = await createClient();
  const { data, error } = await supabase
    .from('slide_records')
    .insert({
      topic: input.topic,
      slide_count: input.slide_count,
      style: input.style,
      slides,
    })
    .select()
    .single();

  if (error) {
    console.error('Supabase insert error:', error);
    return { success: false, error: 'データの保存に失敗しました' };
  }

  revalidatePath('/history');

  return { success: true, data };
}
