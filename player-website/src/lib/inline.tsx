import { Fragment, type ReactNode } from 'react';

// The Player's Guide text keeps its markdown: **bold**, *italic*, [link](#anchor), \[ \].
const TOKEN = /(\*\*[^*]+\*\*|\*[^*]+\*|\[[^\]]+\]\([^)]*\))/g;

export function plain(md: string): string {
  return md
    .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
    .replace(/\*\*([^*]+)\*\*/g, '$1')
    .replace(/\*([^*]+)\*/g, '$1')
    .replace(/\\([[\]])/g, '$1');
}

export function Inline({ text }: { text: string }) {
  const parts = text.replace(/\\([[\]])/g, '$1').split(TOKEN);
  return (
    <>
      {parts.map((p, i): ReactNode => {
        if (p.startsWith('**') && p.endsWith('**')) return <strong key={i}>{p.slice(2, -2)}</strong>;
        if (p.startsWith('*') && p.endsWith('*') && p.length > 2) return <em key={i}>{p.slice(1, -1)}</em>;
        const link = p.match(/^\[([^\]]+)\]\([^)]*\)$/);
        if (link) return <Fragment key={i}>{link[1]}</Fragment>;
        return <Fragment key={i}>{p}</Fragment>;
      })}
    </>
  );
}
