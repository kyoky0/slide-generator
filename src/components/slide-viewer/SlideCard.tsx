import { Slide } from '@/lib/types';

interface SlideCardProps {
  slide: Slide;
  index: number;
  total: number;
}

export function SlideCard({ slide, index, total }: SlideCardProps) {
  return (
    <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow">
      <div className="flex items-center justify-between mb-4">
        <span className="text-xs font-medium text-blue-600 bg-blue-50 px-2.5 py-1 rounded-full">
          {index + 1} / {total}
        </span>
      </div>

      <h3 className="text-lg font-bold text-gray-900 mb-4">{slide.title}</h3>

      <ul className="space-y-2">
        {slide.content.map((item, i) => (
          <li key={i} className="flex items-start gap-2 text-gray-700">
            <span className="text-blue-500 mt-0.5 shrink-0">•</span>
            <span className="text-sm">{item}</span>
          </li>
        ))}
      </ul>

      {slide.notes && (
        <div className="mt-4 pt-4 border-t border-gray-100">
          <p className="text-xs text-gray-400 italic">{slide.notes}</p>
        </div>
      )}
    </div>
  );
}
