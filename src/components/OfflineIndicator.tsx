import React from 'react';
import { WifiOff } from 'lucide-react';
import { useOnlineStatus } from '../hooks/useOnlineStatus';

export const OfflineIndicator: React.FC = () => {
  const isOnline = useOnlineStatus();

  if (isOnline) return null;

  return (
    <div
      role="status"
      className="fixed bottom-20 left-4 z-40 flex items-center gap-2 rounded-xl border border-amber-300 bg-amber-50 px-3.5 py-2 text-xs font-medium text-amber-900 shadow-md dark:border-amber-800 dark:bg-amber-950/95 dark:text-amber-100 md:bottom-5"
    >
      <WifiOff className="h-4 w-4 shrink-0" />
      <span>Offline Mode — Cached quizzes ready</span>
    </div>
  );
};
