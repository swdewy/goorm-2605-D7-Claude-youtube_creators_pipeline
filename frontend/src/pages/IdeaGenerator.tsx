import { useState } from 'react';
import { useMutation } from '@tanstack/react-query';
import { generateIdeas } from '../services/api';
import { useScriptStore } from '../store/useScriptStore';
import { Idea } from '../types/script';
import LoadingSpinner from '../components/LoadingSpinner';
import { useNavigate } from 'react-router-dom';

export default function IdeaGenerator() {
  const [topic, setTopic] = useState('');
  const [count, setCount] = useState(5);
  const { ideas, setIdeas } = useScriptStore();
  const navigate = useNavigate();

  const mutation = useMutation({
    mutationFn: () => generateIdeas({ topic, count }),
    onSuccess: (data) => setIdeas(data),
  });

  function handleUseIdea(idea: Idea) {
    navigate('/generate', { state: { idea } });
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold text-gray-900 mb-6">아이디어 생성</h1>

      <div className="bg-white rounded-xl border border-gray-100 p-6 shadow-sm mb-6">
        <div className="flex gap-3">
          <input
            type="text"
            placeholder="주제 입력 (예: AI 피로감, 디지털 번아웃)"
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && topic && mutation.mutate()}
            className="flex-1 border border-gray-200 rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-purple-300"
          />
          <select
            value={count}
            onChange={(e) => setCount(Number(e.target.value))}
            className="border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none"
          >
            {[3, 5, 7, 10].map((n) => (
              <option key={n} value={n}>{n}개</option>
            ))}
          </select>
          <button
            onClick={() => mutation.mutate()}
            disabled={!topic || mutation.isPending}
            className="bg-purple-600 text-white px-5 py-2 rounded-lg text-sm font-medium hover:bg-purple-700 disabled:opacity-40 transition-colors"
          >
            생성
          </button>
        </div>
        {mutation.isError && (
          <p className="text-red-500 text-xs mt-2">{(mutation.error as Error).message}</p>
        )}
      </div>

      {mutation.isPending && <LoadingSpinner message="아이디어 생성 중..." />}

      {ideas.length > 0 && !mutation.isPending && (
        <div className="grid gap-4">
          {ideas.map((idea, i) => (
            <div key={i} className="bg-white rounded-xl border border-gray-100 p-5 shadow-sm">
              <div className="flex items-start justify-between gap-3 mb-2">
                <h3 className="font-semibold text-gray-800">{idea.title}</h3>
                <span className="shrink-0 text-xs bg-blue-100 text-blue-700 rounded-full px-2 py-0.5">
                  {idea.contentType}
                </span>
              </div>
              <p className="text-xs text-gray-500 mb-1">
                <span className="font-medium text-gray-700">Pain Point</span> — {idea.painPoint}
              </p>
              <p className="text-xs text-gray-500 mb-1">
                <span className="font-medium text-gray-700">감정</span> — {idea.emotion}
              </p>
              <p className="text-xs text-gray-600 bg-gray-50 rounded-lg p-3 mt-2 italic">
                "{idea.hook}"
              </p>
              <button
                onClick={() => handleUseIdea(idea)}
                className="mt-3 text-xs text-purple-600 hover:text-purple-800 font-medium"
              >
                이 아이디어로 대본 생성 →
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
