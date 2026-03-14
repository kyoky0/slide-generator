import { SlideRecord } from '@/lib/types';
import { HistoryCard } from './HistoryCard';

interface HistoryListProps {
  records: SlideRecord[];
}

export function HistoryList({ records }: HistoryListProps) {
  if (records.length === 0) {
    return (
      <div className="text-center py-16 text-gray-400">
        <p className="text-lg">まだ生成履歴がありません</p>
        <p className="text-sm mt-2">スライドを生成するとここに表示されます</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      {records.map((record) => (
        <HistoryCard key={record.id} record={record} />
      ))}
    </div>
  );
}
