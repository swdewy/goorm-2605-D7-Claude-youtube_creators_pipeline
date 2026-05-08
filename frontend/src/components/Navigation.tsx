import { NavLink } from 'react-router-dom';

const links = [
  { to: '/', label: '대시보드', icon: '🏠' },
  { to: '/ideas', label: '아이디어', icon: '💡' },
  { to: '/generate', label: '대본 생성', icon: '✍️' },
  { to: '/calendar', label: '캘린더', icon: '📅' },
];

export default function Navigation() {
  return (
    <nav className="bg-white border-b border-gray-100 sticky top-0 z-10">
      <div className="max-w-6xl mx-auto px-4 flex items-center justify-between h-14">
        <span className="font-bold text-purple-700 text-lg tracking-tight">유유노마드 파이프라인</span>
        <div className="flex gap-1">
          {links.map(({ to, label, icon }) => (
            <NavLink
              key={to}
              to={to}
              end={to === '/'}
              className={({ isActive }) =>
                `px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-purple-100 text-purple-700'
                    : 'text-gray-600 hover:bg-gray-100'
                }`
              }
            >
              <span className="mr-1">{icon}</span>
              {label}
            </NavLink>
          ))}
        </div>
      </div>
    </nav>
  );
}
