import { Script } from '../types/script';
import { useScriptStore } from '../store/useScriptStore';
import { useNavigate } from 'react-router-dom';

interface Props {
  script: Script;
}

export default function ScriptCard({ script }: Props) {
  const { removeScript, selectScript } = useScriptStore();
  const navigate = useNavigate();

  function handleOpen() {
    selectScript(script);
    navigate('/generate');
  }

  return (
    <div className="bg-white rounded-xl border border-gray-100 p-5 shadow-sm hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between gap-3 mb-3">
        <h3 className="font-semibold text-gray-800 text-sm leading-snug line-clamp-2">
          {script.title}
        </h3>
        <span className="shrink-0 text-xs bg-purple-100 text-purple-700 rounded-full px-2 py-0.5">
          {script.tone === 'friendly' ? '친근' : '차분'}
        </span>
      </div>

      <p className="text-xs text-gray-500 mb-1">
        <span className="font-medium text-gray-700">훅</span> — {script.hook}
      </p>
      <p className="text-xs text-gray-400 mb-4">
        {script.topic} · {script.emotion} · {script.duration}초
      </p>

      <div className="flex gap-2">
        <button
          onClick={handleOpen}
          className="flex-1 text-xs bg-purple-600 text-white rounded-lg py-1.5 hover:bg-purple-700 transition-colors"
        >
          열기
        </button>
        <button
          onClick={() => removeScript(script.id)}
          className="text-xs text-gray-400 hover:text-red-500 transition-colors px-2"
        >
          삭제
        </button>
      </div>
    </div>
  );
}
