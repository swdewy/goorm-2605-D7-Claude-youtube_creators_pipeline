import { useState } from 'react';
import { useMutation } from '@tanstack/react-query';
import { generateCalendar } from '../services/api';
import { useScriptStore } from '../store/useScriptStore';
import LoadingSpinner from '../components/LoadingSpinner';

const DAY_COLORS: Record<string, string> = {
  '월요일': 'bg-blue-50 border-blue-200',
  '수요일': 'bg-green-50 border-green-200',
  '금요일': 'bg-purple-50 border-purple-200',
};

export default function ContentCalendar() {
  const { scripts, calendar, setCalendar } = useScriptStore();
  const [startDate, setStartDate] = useState(() => new Date().toISOString().split('T')[0]);

  const mutation = useMutation({
    mutationFn: () =>
      generateCalendar({
        scripts: scripts.map(({ title, topic, emotion }) => ({ title, topic, emotion })),
        startDate,
      }),
    onSuccess: setCalendar,
  });

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold text-gray-900 mb-6">콘텐츠 캘린더</h1>

      <div className="bg-white rounded-xl border border-gray-100 p-6 shadow-sm mb-6">
        <div className="flex gap-3 items-end">
          <div>
            <label className="text-xs font-medium text-gray-600 mb-1 block">시작일</label>
            <input
              type="date"
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
              className="border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-purple-300"
            />
          </div>
          <button
            onClick={() => mutation.mutate()}
            disabled={scripts.length === 0 || mutation.isPending}
            className="bg-purple-600 text-white px-5 py-2 rounded-lg text-sm font-medium hover:bg-purple-700 disabled:opacity-40 transition-colors"
          >
            캘린더 생성
          </button>
          {scripts.length === 0 && (
            <p className="text-xs text-gray-400 self-center">대본을 먼저 생성해주세요.</p>
          )}
        </div>
        {mutation.isError && (
          <p className="text-red-500 text-xs mt-2">{(mutation.error as Error).message}</p>
        )}
      </div>

      {mutation.isPending && <LoadingSpinner message="캘린더 생성 중..." />}

      {calendar.length > 0 && !mutation.isPending && (
        <div className="grid gap-3">
          {calendar.map((item, i) => (
            <div
              key={i}
              className={`rounded-xl border p-4 ${DAY_COLORS[item.dayOfWeek] ?? 'bg-gray-50 border-gray-200'}`}
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-xs font-bold text-gray-700">{item.dayOfWeek}</span>
                    {item.suggestedDate && (
                      <span className="text-xs text-gray-400">{item.suggestedDate}</span>
                    )}
                    <span className="text-xs bg-white border border-gray-200 text-gray-600 rounded-full px-2 py-0.5">
                      {item.contentType}
                    </span>
                  </div>
                  <p className="font-medium text-gray-800 text-sm">{item.title}</p>
                  <p className="text-xs text-gray-500 mt-0.5">
                    {item.topic} · {item.emotion}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
