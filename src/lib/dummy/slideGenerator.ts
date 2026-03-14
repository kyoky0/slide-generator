import { GenerateSlideInput, Slide, SlideStyle } from '@/lib/types';

const styleDescriptions: Record<SlideStyle, string> = {
  business: 'プロフェッショナルで簡潔なビジネス向け',
  casual: 'フレンドリーでわかりやすいカジュアル向け',
  academic: '詳細で論理的な学術向け',
};

function generateSlide(topic: string, index: number, total: number, style: SlideStyle): Slide {
  if (index === 0) {
    return {
      title: topic,
      content: [
        `${styleDescriptions[style]}プレゼンテーション`,
        `全${total}スライド構成`,
        '本日のアジェンダをご覧ください',
      ],
      notes: 'オープニングスライド：聴衆の注意を引きつけましょう',
    };
  }

  if (index === total - 1) {
    return {
      title: 'まとめ',
      content: [
        `${topic}について理解を深めました`,
        '重要なポイントを振り返りましょう',
        'ご質問はありますか？',
      ],
      notes: 'クロージングスライド：質疑応答の時間を設けましょう',
    };
  }

  const sections = [
    {
      title: `${topic}の背景`,
      content: [
        `${topic}が重要な理由`,
        '現状の課題と機会',
        '本テーマを取り上げる意義',
      ],
    },
    {
      title: `${topic}の主要概念`,
      content: [
        '基本的な定義と用語',
        'コアとなる考え方',
        '実践的な応用例',
      ],
    },
    {
      title: `${topic}の実装方法`,
      content: [
        'ステップ1：準備と計画',
        'ステップ2：実行フェーズ',
        'ステップ3：評価と改善',
      ],
    },
    {
      title: `${topic}のメリット`,
      content: [
        '効率性の向上',
        'コスト削減の効果',
        '品質改善のポイント',
      ],
    },
    {
      title: `${topic}の事例紹介`,
      content: [
        '成功事例：企業Aの取り組み',
        '学んだ教訓と改善点',
        '今後の展望',
      ],
    },
  ];

  const sectionIndex = (index - 1) % sections.length;
  const section = sections[sectionIndex];

  return {
    title: section.title,
    content: section.content,
    notes: `スライド${index + 1}/${total}：${section.title}について詳しく説明します`,
  };
}

export async function generateSlides(input: GenerateSlideInput): Promise<Slide[]> {
  // Simulate API delay
  await new Promise((resolve) => setTimeout(resolve, 2000));

  const slides: Slide[] = [];
  for (let i = 0; i < input.slide_count; i++) {
    slides.push(generateSlide(input.topic, i, input.slide_count, input.style));
  }

  return slides;
}
