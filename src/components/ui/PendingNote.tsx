import React from "react";

interface PendingNoteProps {
  title: string;
  children: React.ReactNode;
  reveal?: boolean;
}

export function PendingNote({ title, children, reveal = true }: PendingNoteProps) {
  return (
    <div className="pending-note" {...(reveal ? { "data-reveal": "" } : {})}>
      <div>
        <strong>{title}</strong> {children}
      </div>
    </div>
  );
}
