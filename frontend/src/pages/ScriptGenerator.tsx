import { useState, useEffect } from 'react';
import { useMutation } from '@tanstack/react-query';
import { useLocation } from 'react-router-dom';
import { generateScript, analyzeEmotion, validateTone } from '../services/api';
import { useScriptStore } from '../store/useScriptStore';
import { Idea, Script, EmotionAnalysis, ToneValidationResult } from '../types/script';
import LoadingSpinner from '../components/LoadingSpinner';

const EMOTIONS = ['AI 피로감', '번아웃', '비교 불안', '생산성 강박', '디지털 과부하', '뒤처짐 공포'];

export default function ScriptGenerator() {
  const location = useLocation();
  const idea = location.state?.idea as Idea | undefined;
  const { selectedScript, addScript, selectScript } = useScriptStore();

  const [topic, setTopic] = useState(idea?.title ?? selectedScript?.topic ?? '');
  const [painPoint, setPainPoint] = useState(idea?.painPoint ?? selectedScript?.painPoint ?? '');
  const [emotion, setEmotion] = useState(idea?.emotion ?? selectedScript?.emotion ?? '');
  const [tone, setTone] = useState<'friendly' | 'calm'>(selectedScript?.tone ?? 'friendly');
  const [duration, setDuration] = useState(selectedScript?.duration ?? 45);

  const [result, setResult] = useState<Script | null>(selectedScript);
  const [analysis, setAnalysis] = useState<EmotionAnalysis | null>(null);
  const [validation, setValidation] = useState<ToneValidationResult | null>(null);

  useEffect(() => {
    return () => selectScript(null);
  }, [selectScript]);

  const generateMutation = useMutation({
    mutationFn: () => generateScript({ topic, painPoint, emotion, tone, duration }),
    onSuccess: (data) => {
      setResult(data);
      setAnalysis(null);
      setValidation(null);
      addScript(data);
    },
  });

  const analyzeMutation = useMutation({
    mutationFn: () => analyzeEmotion({ script: result!.script, hook: result!.hook, emotion, topic }),
    onSuccess: setAnalysis,
  });

  const validateMutation = useMutation({
    mutationFn: () => validateTone({ script: result!.script, hook: result!.hook, tone }),
    onSuccess: setValidation,
  });

  const isLoading = generateMutation.isPending || analyzeMutation.isPending || validateMutation.isPending;

  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold text-gray-900 mb-6">대본 생성</h1>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Input form */}
        <div className="bg-white rounded-xl border border-gray-100 p-6 shadow-sm space-y-4">
          <h2 className="font-semibold text-gray-800">입력 정보</h2>

          <div>
            <label className="text-xs font-medium text-gray-600 mb-1 block">주제 *</label>
            <input
              type="text"
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              placeholder="예: AI 시대 번아웃"
              className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-purple-300"
            />
          </div>

          <div>
            <label className="text-xs font-medium text-gray-600 mb-1 block">Pain Point *</label>
            <input
              type="text"
              value={painPoint}
              onChange={(e) => setPainPoint(e.target.value)}
              placeholder="예: 매일 새로운 AI 툴 공부해야 할 것 같은 압박"
              className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-purple-300"
            />
          </div>

          <div>
            <label className="text-xs font-medium text-gray-600 mb-1 block">핵심 감정 *</label>
            <div className="flex flex-wrap gap-2 mb-2">
              {EMOTIONS.map((e) => (
                <button
                  key={e}
                  onClick={() => setEmotion(e)}
                  className={`text-xs px-3 py-1 rounded-full border transition-colors ${
                    emotion === e
                      ? 'bg-purple-600 text-white border-purple-600'
                      : 'border-gray-200 text-gray-600 hover:border-purple-300'
                  }`}
                >
                  {e}
                </button>
              ))}
            </div>
            <input
              type="text"
              value={emotion}
              onChange={(e) => setEmotion(e.target.value)}
              placeholder="직접 입력"
              className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-purple-300"
            />
          </div>

          <div className="flex gap-4">
            <div className="flex-1">
              <label className="text-xs font-medium text-gray-600 mb-1 block">톤</label>
              <select
                value={tone}
                onChange={(e) => setTone(e.target.value as 'friendly' | 'calm')}
                className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none"
              >
                <option value="friendly">친근한 반말</option>
                <option value="calm">차분한 반말</option>
              </select>
            </div>
            <div className="flex-1">
              <label className="text-xs font-medium text-gray-600 mb-1 block">길이 (초)</label>
              <select
                value={duration}
                onChange={(e) => setDuration(Number(e.target.value))}
                className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none"
              >
                {[30, 45, 60, 90].map((d) => (
                  <option key={d} value={d}>{d}초</option>
                ))}
              </select>
            </div>
          </div>

          <button
            onClick={() => generateMutation.mutate()}
            disabled={!topic || !painPoint || !emotion || isLoading}
            className="w-full bg-purple-600 text-white rounded-lg py-2.5 text-sm font-medium hover:bg-purple-700 disabled:opacity-40 transition-colors"
          >
            {generateMutation.isPending ? '생성 중...' : '대본 생성'}
          </button>

          {generateMutation.isError && (
            <p className="text-red-500 text-xs">{(generateMutation.error as Error).message}</p>
          )}
        </div>

        {/* Result */}
        <div className="space-y-4">
          {isLoading && <LoadingSpinner message={
            generateMutation.isPending ? 'AI가 대본을 작성 중입니다...' :
            analyzeMutation.isPending ? '감정 분석 중...' : '톤 검증 중...'
          } />}

          {result && !isLoading && (
            <div className="bg-white rounded-xl border border-gray-100 p-6 shadow-sm">
              <h2 className="font-semibold text-gray-800 mb-3">{result.title}</h2>

              <div className="bg-purple-50 rounded-lg p-3 mb-4">
                <p className="text-xs font-medium text-purple-700 mb-1">훅</p>
                <p className="text-sm text-purple-900 italic">"{result.hook}"</p>
              </div>

              <div className="mb-4">
                <p className="text-xs font-medium text-gray-600 mb-1">대본</p>
                <p className="text-sm text-gray-700 whitespace-pre-wrap leading-relaxed">{result.script}</p>
              </div>

              <div className="grid grid-cols-3 gap-2 text-xs text-gray-500 border-t pt-3">
                <div><span className="font-medium block text-gray-700">장면 가이드</span>{result.sceneGuide}</div>
                <div><span className="font-medium block text-gray-700">자막 스타일</span>{result.subtitleStyle}</div>
                <div><span className="font-medium block text-gray-700">BGM 무드</span>{result.bgmMood}</div>
              </div>

              <div className="flex gap-2 mt-4">
                <button
                  onClick={() => analyzeMutation.mutate()}
                  disabled={analyzeMutation.isPending}
                  className="flex-1 text-xs border border-purple-300 text-purple-700 rounded-lg py-1.5 hover:bg-purple-50 transition-colors"
                >
                  감정 분석
                </button>
                <button
                  onClick={() => validateMutation.mutate()}
                  disabled={validateMutation.isPending}
                  className="flex-1 text-xs border border-blue-300 text-blue-700 rounded-lg py-1.5 hover:bg-blue-50 transition-colors"
                >
                  톤 검증
                </button>
              </div>
            </div>
          )}

          {analysis && (
            <div className="bg-white rounded-xl border border-gray-100 p-5 shadow-sm">
              <h3 className="font-semibold text-gray-800 text-sm mb-3">감정 분석 결과</h3>
              <p className="text-xs mb-2">
                <span className="font-medium text-gray-700">주요 감정</span>{' '}
                <span className="text-purple-700">{analysis.primaryEmotion}</span>
              </p>
              <p className="text-xs mb-2">
                <span className="font-medium text-gray-700">캐릭터 일관성</span>{' '}
                <span className={analysis.characterConsistency >= 70 ? 'text-green-600' : 'text-orange-500'}>
                  {analysis.characterConsistency}점
                </span>
              </p>
              <div className="text-xs text-gray-600 space-y-1">
                {analysis.suggestions.map((s, i) => (
                  <p key={i} className="flex gap-1"><span>💬</span>{s}</p>
                ))}
              </div>
            </div>
          )}

          {validation && (
            <div className="bg-white rounded-xl border border-gray-100 p-5 shadow-sm">
              <h3 className="font-semibold text-gray-800 text-sm mb-3">톤 검증 결과</h3>
              <div className="flex items-center gap-3 mb-3">
                <span className={`text-xs font-medium px-2 py-1 rounded-full ${
                  validation.isValid ? 'bg-green-100 text-green-700' : 'bg-orange-100 text-orange-700'
                }`}>
                  {validation.isValid ? '통과' : '수정 필요'}
                </span>
                <span className="text-sm font-bold text-gray-800">{validation.score}점</span>
              </div>
              {validation.issues.length > 0 && (
                <div className="text-xs text-gray-600 space-y-1">
                  {validation.issues.map((issue, i) => (
                    <p key={i} className="flex gap-1"><span>⚠️</span>{issue}</p>
                  ))}
                </div>
              )}
              {validation.correctedScript && (
                <div className="mt-3">
                  <p className="text-xs font-medium text-gray-700 mb-1">수정된 대본</p>
                  <p className="text-xs text-gray-600 bg-gray-50 rounded-lg p-3 whitespace-pre-wrap">
                    {validation.correctedScript}
                  </p>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
