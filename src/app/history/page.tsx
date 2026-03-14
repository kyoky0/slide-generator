import { createClient } from '@/lib/supabase/server';
import { HistoryList } from '@/components/history/HistoryList';
import { SlideRecord } from '@/lib/types';

export const dynamic = 'force-dynamic';

export default async function HistoryPage() {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from('slide_records')
    .select('*')
    .order('created_at', { ascending: false });

  if (error) {
    return (
      <div className="text-red-600 bg-red-50 border border-red-200 rounded-xl p-6">
        データの取得に失敗しました: {error.message}
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">生成履歴</h1>
        <p className="text-gray-500 mt-2">過去に生成したスライドの一覧です</p>
      </div>
      <HistoryList records={(data as SlideRecord[]) ?? []} />
    </div>
  );
}
