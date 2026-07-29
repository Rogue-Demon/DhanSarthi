import { MessageCircle } from 'lucide-react';

export const ChatBot = () => (
  <aside aria-label="AI assistant placeholder" className="fixed bottom-4 right-4">
    <div className="flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-3 text-sm text-slate-700">
      <MessageCircle aria-hidden="true" size={18} />
      AI assistant
    </div>
  </aside>
);
