'use client';

import { useState } from 'react';
import { generateAndSaveSlides } from '@/app/actions/slides';
import { SlideRecord } from '@/lib/types';
import { SubmitButton } from './SubmitButton';
import { SlideViewer } from '@/components/slide-viewer/SlideViewer';

export function SlideForm() {
  const [result, setResult] = useState<SlideRecord | null>(null);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(formData: FormData) {
    setError(null);
    setResult(null);

    const response = await generateAndSaveSlides(formData);

    if (response.success && response.data) {
      setResult(response.data);
    } else {
      setError(response.error ?? '不明なエラーが発生しました');
    }
  }

  return (
    <div className="space-y-8">
      <form action={handleSubmit} className="bg-white rounded-xl shadow-md p-6 space-y-5">
        <div>
          <label htmlFor="topic" className="block text-sm font-medium text-gray-700 mb-1">
            トピック <span className="text-red-500">*</span>
          </label>
          <input
            id="topic"
            name="topic"
            type="text"
            required
            placeholder="例：AIの未来、リモートワークの課題"
            className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>

        <div>
          <label htmlFor="slide_count" className="block text-sm font-medium text-gray-700 mb-1">
            スライド枚数
          </label>
          <select
            id="slide_count"
            name="slide_count"
            defaultValue="5"
            className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            {[3, 4, 5, 6, 7, 8, 9, 10].map((n) => (
              <option key={n} value={n}>
                {n}枚
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">スタイル</label>
          <div className="grid grid-cols-3 gap-3">
            {[
              { value: 'business', label: 'ビジネス', desc: 'プロフェッショナル' },
              { value: 'casual', label: 'カジュアル', desc: 'わかりやすい' },
              { value: 'academic', label: 'アカデミック', desc: '詳細・論理的' },
            ].map(({ value, label, desc }) => (
              <label
                key={value}
                className="flex flex-col items-center cursor-pointer border rounded-lg p-3 hover:border-blue-400 transition-colors has-[:checked]:border-blue-600 has-[:checked]:bg-blue-50"
              >
                <input
                  type="radio"
                  name="style"
                  value={value}
                  defaultChecked={value === 'business'}
                  className="sr-only"
                />
                <span className="font-medium text-gray-800">{label}</span>
                <span className="text-xs text-gray-500 mt-1">{desc}</span>
              </label>
            ))}
          </div>
        </div>

        {error && (
          <p className="text-red-600 text-sm bg-red-50 border border-red-200 rounded-lg px-4 py-3">
            {error}
          </p>
        )}

        <SubmitButton />
      </form>

      {result && <SlideViewer record={result} />}
    </div>
  );
}
