import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

const getOrCreateSessionId = () => {
  let sessionId = localStorage.getItem('app-session-id');
  if (!sessionId) {
    sessionId = crypto.randomUUID();
    localStorage.setItem('app-session-id', sessionId);
  }
  return sessionId;
};

export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  global: {
    headers: {
      'x-session-id': getOrCreateSessionId(),
    },
  },
});

export type ExecutedMemo = {
  id: string;
  content: string;
  completed_at: string;
  created_at: string;
  session_id: string;
};
