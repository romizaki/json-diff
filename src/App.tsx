import { useState, useMemo } from 'react';
import { Moon, Sun, Code2, Wand2 } from 'lucide-react';
import { useTheme } from './hooks/useTheme';
import { DiffEditor } from './components/DiffEditor';
import { compareJSON } from './utils/diffUtils';
import { detectDuplicateKeys } from './utils/detectDuplicateKeys';
import Swal from 'sweetalert2';

const defaultLeft = `{
  "name": "romizaki",
  "age": 30,
  "city": "Surabaya"
}`;

const defaultRight = `{
  "Name": "romizaki",
  "age": 30,
  "location": "Surabaya"
}`;

function beautifyJSON(value: string): string {
    try {
        const parsed = JSON.parse(value);
        return JSON.stringify(parsed, null, 2);
    } catch {
        return value;
    }
}



function App() {
    const { isDark, toggleTheme } = useTheme();
    const [leftText, setLeftText] = useState(defaultLeft);
    const [rightText, setRightText] = useState(defaultRight);

    const diff = useMemo(
        () => compareJSON(leftText, rightText),
        [leftText, rightText]
    );

    const beautifyBoth = () => {
        const messages: string[] = [];

        const leftDuplicates = detectDuplicateKeys(leftText);
        const rightDuplicates = detectDuplicateKeys(rightText);

        leftDuplicates.forEach(d => {
            messages.push(
                `Left → "${d.key}" at lines ${d.lines.join(', ')}`
            );
        });

        rightDuplicates.forEach(d => {
            messages.push(
                `Right → "${d.key}" at lines ${d.lines.join(', ')}`
            );
        });

        if (messages.length > 0) {
            Swal.fire({
                icon: 'warning',
                title: 'Duplicate JSON Keys Detected',
                html: `
                    <ul style="text-align:left; padding-left:20px;">
                        ${messages.map(m => `<li>${m}</li>`).join('')}
                    </ul>
                `,
                confirmButtonText: 'Continue Beautify',
                showCancelButton: true,
                cancelButtonText: 'Cancel'
            }).then(result => {
                if (!result.isConfirmed) return;

                setLeftText(beautifyJSON(leftText));
                setRightText(beautifyJSON(rightText));
            });

            return;
        }

        setLeftText(beautifyJSON(leftText));
        setRightText(beautifyJSON(rightText));
    };




    return (
        <div className="h-screen flex flex-col bg-white dark:bg-gray-950">
            <header className="bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800 px-6 py-4 flex items-center justify-between">
                <div className="flex items-center gap-3">
                    <Code2 className="w-8 h-8 text-blue-600 dark:text-blue-400" />
                    <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
                        Paste here please
                    </h1>
                </div>

                <div className="flex items-center gap-2">
                    <button
                        onClick={beautifyBoth}
                        className="flex items-center gap-2 px-3 py-2 text-sm rounded-lg bg-blue-600 text-white hover:bg-blue-700 transition-colors"
                    >
                        <Wand2 className="w-4 h-4" />
                        Beautify
                    </button>

                    <button
                        onClick={toggleTheme}
                        className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
                        aria-label="Toggle theme"
                    >
                        {isDark ? (
                            <Sun className="w-5 h-5 text-gray-400" />
                        ) : (
                            <Moon className="w-5 h-5 text-gray-600" />
                        )}
                    </button>
                </div>
            </header>

            <div className="flex-1 flex border-t border-gray-200 dark:border-gray-800 overflow-hidden">
                <DiffEditor
                    lines={diff.left}
                    value={leftText}
                    onChange={setLeftText}
                    title="Left"
                />
                <div className="w-px bg-gray-300 dark:bg-gray-700" />
                <DiffEditor
                    lines={diff.right}
                    value={rightText}
                    onChange={setRightText}
                    title="Right"
                />
            </div>

            <footer className="bg-gray-50 dark:bg-gray-900 border-t border-gray-200 dark:border-gray-800 px-6 py-3">
                <div className="flex items-center gap-6 text-xs text-gray-600 dark:text-gray-400">
                    <div className="flex items-center gap-2">
                        <div className="w-4 h-4 bg-red-200 dark:bg-red-900/50 border border-red-400 dark:border-red-700 rounded" />
                        <span>Different Variables</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <div className="w-4 h-4 bg-yellow-200 dark:bg-yellow-900/50 border border-yellow-400 dark:border-yellow-700 rounded" />
                        <span>Case Differences</span>
                    </div>
                </div>
            </footer>
        </div>
    );
}

export default App;
