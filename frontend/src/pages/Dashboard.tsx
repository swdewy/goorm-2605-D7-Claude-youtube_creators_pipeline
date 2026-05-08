import { useScriptStore } from '../store/useScriptStore';
import ScriptCard from '../components/ScriptCard';
import { useNavigate } from 'react-router-dom';

export default function Dashboard() {
  const { scripts } = useScriptStore();
  const navigate = useNavigate();

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">대시보드</h1>
          <p className="text-sm text-gray-500 mt-1">생성된 대본 {scripts.length}개</p>
        </div>
        <button
          onClick={() => navigate('/generate')}
          className="bg-purple-600 text-white px-4 py-2 rounded-xl text-sm font-medium hover:bg-purple-700 transition-colors"
        >
          + 새 대본
        </button>
      </div>

      {scripts.length === 0 ? (
        <div className="text-center py-24 text-gray-400">
          <p className="text-4xl mb-4">✍️</p>
          <p className="text-sm">아직 생성된 대본이 없습니다.</p>
          <button
            onClick={() => navigate('/generate')}
            className="mt-4 text-purple-600 text-sm underline underline-offset-2"
          >
            첫 대본 만들기
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {scripts.map((s) => (
            <ScriptCard key={s.id} script={s} />
          ))}
        </div>
      )}
    </div>
  );
}
