import { DiffLine } from '../types';

interface DiffViewerProps {
  lines: DiffLine[];
}

export function DiffViewer({ lines }: DiffViewerProps) {
  return (
    <div className="flex-1 overflow-auto">
      {lines.map((line) => (
        <div
          key={line.lineNumber}
          className={`flex font-mono text-sm ${
            line.type === 'variable-diff'
              ? 'bg-red-100 dark:bg-red-900/30'
              : line.type === 'case-diff'
              ? 'bg-yellow-100 dark:bg-yellow-900/30'
              : ''
          }`}
          style={{ minHeight: '24px' }}
        >
          <div className="px-3 py-1 text-xs text-gray-500 dark:text-gray-500 bg-gray-50 dark:bg-gray-900 border-r border-gray-300 dark:border-gray-700 text-right select-none" style={{ minWidth: '50px' }}>
            {line.lineNumber}
          </div>
          <div className="px-3 py-1 flex-1 text-gray-900 dark:text-gray-100 whitespace-pre">
            {line.content || ' '}
          </div>
        </div>
      ))}
    </div>
  );
}
