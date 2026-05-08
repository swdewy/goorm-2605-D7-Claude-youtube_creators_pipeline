import { create } from 'zustand';
import { Script, Idea, ContentCalendarItem } from '../types/script';

interface ScriptStore {
  scripts: Script[];
  ideas: Idea[];
  calendar: ContentCalendarItem[];
  selectedScript: Script | null;

  addScript: (script: Script) => void;
  removeScript: (id: string) => void;
  setIdeas: (ideas: Idea[]) => void;
  setCalendar: (calendar: ContentCalendarItem[]) => void;
  selectScript: (script: Script | null) => void;
}

export const useScriptStore = create<ScriptStore>((set) => ({
  scripts: [],
  ideas: [],
  calendar: [],
  selectedScript: null,

  addScript: (script) => set((state) => ({ scripts: [script, ...state.scripts] })),
  removeScript: (id) => set((state) => ({ scripts: state.scripts.filter((s) => s.id !== id) })),
  setIdeas: (ideas) => set({ ideas }),
  setCalendar: (calendar) => set({ calendar }),
  selectScript: (selectedScript) => set({ selectedScript }),
}));
