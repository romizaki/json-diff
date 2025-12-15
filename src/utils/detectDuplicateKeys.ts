export interface DuplicateKeyResult {
    key: string;
    lines: number[];
}

export function detectDuplicateKeys(jsonText: string): DuplicateKeyResult[] {
    const keyMap = new Map<string, number[]>();

    const lines = jsonText.split('\n');

    lines.forEach((line, index) => {
        const match = line.match(/^\s*"([^"]+)"\s*:/);
        if (!match) return;

        const key = match[1];
        const lineNumber = index + 1;

        if (!keyMap.has(key)) {
            keyMap.set(key, []);
        }

        keyMap.get(key)!.push(lineNumber);
    });

    return Array.from(keyMap.entries())
        .filter(([, lines]) => lines.length > 1)
        .map(([key, lines]) => ({ key, lines }));
}
