import { useRef, useEffect } from 'react';
import { DiffLine } from '../types';

interface DiffEditorProps {
  lines: DiffLine[];
  value: string;
  onChange: (value: string) => void;
  title: string;
}

export function DiffEditor({ lines, value, onChange, title }: DiffEditorProps) {
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const lineNumbersRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const textarea = textareaRef.current;
    const lineNumbers = lineNumbersRef.current;

    if (!textarea || !lineNumbers) return;

    const handleScroll = () => {
      lineNumbers.scrollTop = textarea.scrollTop;
    };

    textarea.addEventListener('scroll', handleScroll);
    return () => textarea.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="flex-1 flex flex-col">
      <div className="bg-gray-100 dark:bg-gray-800 px-4 py-2 border-b border-gray-300 dark:border-gray-700">
        <h2 className="text-sm font-semibold text-gray-700 dark:text-gray-300">
          {title}
        </h2>
      </div>

      <div className="flex-1 flex overflow-hidden">
        <div
          ref={lineNumbersRef}
          className="bg-gray-50 dark:bg-gray-900 border-r border-gray-300 dark:border-gray-700 overflow-hidden pt-1"
        >
          {lines.map((line) => (
            <div
              key={line.lineNumber}
              className={`px-3 text-xs font-mono text-gray-500 text-right select-none ${
                line.type === 'variable-diff'
                  ? 'bg-red-100 dark:bg-red-900/30'
                  : line.type === 'case-diff'
                  ? 'bg-yellow-100 dark:bg-yellow-900/30'
                  : ''
              }`}
              style={{
                height: '24px',
                lineHeight: '24px'
              }}
            >
              {line.lineNumber}
            </div>
          ))}
        </div>

        {/* TEXTAREA */}
        <textarea
          ref={textareaRef}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          spellCheck={false}
          className="flex-1 px-3 py-1 font-mono text-sm bg-white dark:bg-gray-950 text-gray-900 dark:text-gray-100 resize-none focus:outline-none"
          style={{
            lineHeight: '24px',
            tabSize: 2
          }}
        />
      </div>
    </div>
  );
}
