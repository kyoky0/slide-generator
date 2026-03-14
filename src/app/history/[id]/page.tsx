import { notFound } from 'next/navigation';
import Link from 'next/link';
import { createClient } from '@/lib/supabase/server';
import { SlideViewer } from '@/components/slide-viewer/SlideViewer';
import { SlideRecord } from '@/lib/types';

interface Props {
  params: Promise<{ id: string }>;
}

export default async function HistoryDetailPage({ params }: Props) {
  const { id } = await params;
  const supabase = await createClient();

  const { data, error } = await supabase
    .from('slide_records')
    .select('*')
    .eq('id', id)
    .single();

  if (error || !data) {
    notFound();
  }

  const record = data as SlideRecord;
  const date = new Date(record.created_at).toLocaleString('ja-JP', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
  });

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Link
          href="/history"
          className="text-sm text-blue-600 hover:text-blue-700 font-medium"
        >
          ← 履歴一覧に戻る
        </Link>
        <span className="text-gray-300">|</span>
        <span className="text-sm text-gray-500">{date}</span>
      </div>

      <SlideViewer record={record} />
    </div>
  );
}
