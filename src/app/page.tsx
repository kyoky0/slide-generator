import { SlideForm } from '@/components/slide-form/SlideForm';

export default function HomePage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">スライドを生成</h1>
        <p className="text-gray-500 mt-2">トピックを入力して、AIがスライドを自動生成します</p>
      </div>
      <SlideForm />
    </div>
  );
}
