'use client';

import { useFormStatus } from 'react-dom';
import { LoadingSpinner } from '@/components/ui/LoadingSpinner';

export function SubmitButton() {
  const { pending } = useFormStatus();

  return (
    <button
      type="submit"
      disabled={pending}
      className="w-full flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white font-semibold py-3 px-6 rounded-lg transition-colors duration-200 disabled:cursor-not-allowed"
    >
      {pending ? (
        <>
          <LoadingSpinner />
          <span>生成中...</span>
        </>
      ) : (
        <span>スライドを生成</span>
      )}
    </button>
  );
}
