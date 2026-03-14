import { SlideRecord, SlideStyle } from '@/lib/types';
import { SlideCard } from './SlideCard';

const styleLabels: Record<SlideStyle, string> = {
  business: 'ビジネス',
  casual: 'カジュアル',
  academic: 'アカデミック',
};

interface SlideViewerProps {
  record: SlideRecord;
}

export function SlideViewer({ record }: SlideViewerProps) {
  return (
    <div className="bg-gray-50 rounded-xl p-6 space-y-4">
      <div className="flex flex-wrap items-center gap-3">
        <h2 className="text-xl font-bold text-gray-900">{record.topic}</h2>
        <span className="text-sm text-gray-500 bg-white border border-gray-200 px-3 py-1 rounded-full">
          {styleLabels[record.style]}
        </span>
        <span className="text-sm text-gray-500 bg-white border border-gray-200 px-3 py-1 rounded-full">
          {record.slide_count}枚
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {record.slides.map((slide, i) => (
          <SlideCard
            key={i}
            slide={slide}
            index={i}
            total={record.slides.length}
          />
        ))}
      </div>
    </div>
  );
}
