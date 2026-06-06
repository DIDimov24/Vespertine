'use client';

import { useState } from 'react';
import { Pencil } from 'lucide-react';
import { createClient } from '@/shared/lib/supabase/client';

function getPaceLabel(finished: number, goal: number): string {
  const now = new Date();
  const start = new Date(now.getFullYear(), 0, 1);
  const end = new Date(now.getFullYear() + 1, 0, 1);
  const elapsed = (now.getTime() - start.getTime()) / (end.getTime() - start.getTime());
  const expected = Math.floor(elapsed * goal);
  const behind = expected - finished;
  if (behind >= 1) return `${behind} book${behind > 1 ? 's' : ''} behind pace`;
  return 'On pace';
}

export function GoalStrip({
  userId,
  initialGoal,
  finishedCount,
}: {
  userId: string;
  initialGoal: number | null;
  finishedCount: number;
}) {
  const [goal, setGoal] = useState<number | null>(initialGoal);
  const [editing, setEditing] = useState(false);
  const [inputVal, setInputVal] = useState('');
  const supabase = createClient();

  async function saveGoal(raw: string) {
    const n = parseInt(raw, 10);
    const next = !isNaN(n) && n > 0 ? n : null;
    setGoal(next);
    setEditing(false);
    await supabase.from('profiles').update({ reading_goal: next }).eq('id', userId);
  }

  if (goal == null && !editing) {
    return (
      <button
        onClick={() => {
          setEditing(true);
          setInputVal('');
        }}
        className="text-sm text-muted-foreground hover:text-(--color-foreground) transition-colors"
      >
        Set a reading goal →
      </button>
    );
  }

  if (editing) {
    return (
      <div className="flex items-center gap-2">
        <input
          type="number"
          min={1}
          autoFocus
          value={inputVal}
          onChange={e => setInputVal(e.target.value)}
          onBlur={() => saveGoal(inputVal)}
          onKeyDown={e => {
            if (e.key === 'Enter') saveGoal(inputVal);
            if (e.key === 'Escape') setEditing(false);
          }}
          placeholder="Books to read…"
          className="w-36 px-3 py-1.5 rounded-lg text-sm bg-muted/60 border border-border outline-none focus:border-(--color-primary)/50 text-(--color-foreground) placeholder:text-muted-foreground [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
        />
      </div>
    );
  }

  const pct = Math.min((finishedCount / goal!) * 100, 100);
  const exceeded = finishedCount >= goal!;

  return (
    <div className="flex flex-col gap-2 max-w-xs">
      <div className="flex items-center gap-3">
        <span className="text-sm text-(--color-foreground)">
          {finishedCount} of <span className="font-medium">{goal}</span> books
        </span>
        <button
          onClick={() => {
            setEditing(true);
            setInputVal(String(goal));
          }}
          aria-label="Edit reading goal"
          className="text-muted-foreground hover:text-(--color-foreground) transition-colors"
        >
          <Pencil size={13} />
        </button>
        {!exceeded && (
          <span className="text-xs text-muted-foreground">
            {getPaceLabel(finishedCount, goal!)}
          </span>
        )}
      </div>
      <div className="h-1.5 w-full rounded-full bg-muted/60 overflow-hidden">
        <div
          className="h-full rounded-full bg-(--color-primary) transition-all duration-500"
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
}
