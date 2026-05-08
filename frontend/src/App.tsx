import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import Navigation from './components/Navigation';
import Dashboard from './pages/Dashboard';
import IdeaGenerator from './pages/IdeaGenerator';
import ScriptGenerator from './pages/ScriptGenerator';
import ContentCalendar from './pages/ContentCalendar';

const queryClient = new QueryClient({
  defaultOptions: { queries: { retry: 1 } },
});

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <div className="min-h-screen bg-gray-50">
          <Navigation />
          <main>
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/ideas" element={<IdeaGenerator />} />
              <Route path="/generate" element={<ScriptGenerator />} />
              <Route path="/calendar" element={<ContentCalendar />} />
            </Routes>
          </main>
        </div>
      </BrowserRouter>
    </QueryClientProvider>
  );
}
