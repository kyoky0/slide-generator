import Link from 'next/link';
import { SlideRecord, SlideStyle } from '@/lib/types';

const styleLabels: Record<SlideStyle, string> = {
  business: 'ビジネス',
  casual: 'カジュアル',
  academic: 'アカデミック',
};

interface HistoryCardProps {
  record: SlideRecord;
}

export function HistoryCard({ record }: HistoryCardProps) {
  const date = new Date(record.created_at).toLocaleString('ja-JP', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
  });

  return (
    <Link
      href={`/history/${record.id}`}
      className="block bg-white border border-gray-200 rounded-xl p-5 hover:shadow-md hover:border-blue-300 transition-all duration-200"
    >
      <div className="flex items-start justify-between gap-4">
        <h3 className="font-semibold text-gray-900 text-lg leading-tight">{record.topic}</h3>
        <span className="text-xs text-gray-400 whitespace-nowrap mt-1">{date}</span>
      </div>

      <div className="flex gap-2 mt-3">
        <span className="text-xs bg-blue-50 text-blue-700 border border-blue-200 px-2.5 py-1 rounded-full">
          {styleLabels[record.style]}
        </span>
        <span className="text-xs bg-gray-50 text-gray-600 border border-gray-200 px-2.5 py-1 rounded-full">
          {record.slide_count}枚
        </span>
      </div>

      <p className="mt-3 text-sm text-blue-600 hover:underline">詳細を見る →</p>
    </Link>
  );
}
