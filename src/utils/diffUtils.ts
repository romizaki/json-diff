import { DiffLine } from '../types';

export function compareJSON(leftText: string, rightText: string): { left: DiffLine[], right: DiffLine[] } {
    const leftLines = leftText.split('\n');
    const rightLines = rightText.split('\n');
    const maxLines = Math.max(leftLines.length, rightLines.length);

    const leftDiff: DiffLine[] = [];
    const rightDiff: DiffLine[] = [];

    for (let i = 0; i < maxLines; i++) {
        const leftLine = leftLines[i] || '';
        const rightLine = rightLines[i] || '';
        const lineNumber = i + 1;

        const comparison = compareSingleLine(leftLine, rightLine);

        leftDiff.push({
            lineNumber,
            content: leftLine,
            type: comparison.leftType
        });

        rightDiff.push({
            lineNumber,
            content: rightLine,
            type: comparison.rightType
        });
    }

    return { left: leftDiff, right: rightDiff };
}

function compareSingleLine(leftLine: string, rightLine: string): { leftType: DiffLine['type'], rightType: DiffLine['type'] } {
    if (!leftLine && !rightLine) {
        return { leftType: 'empty', rightType: 'empty' };
    }

    if (!leftLine) {
        return { leftType: 'empty', rightType: 'variable-diff' };
    }

    if (!rightLine) {
        return { leftType: 'variable-diff', rightType: 'empty' };
    }

    const leftTrimmed = leftLine.trim();
    const rightTrimmed = rightLine.trim();

    if (leftTrimmed === rightTrimmed) {
        return { leftType: 'match', rightType: 'match' };
    }

    if (leftTrimmed.toLowerCase() === rightTrimmed.toLowerCase()) {
        return { leftType: 'case-diff', rightType: 'case-diff' };
    }

        return { leftType: 'variable-diff', rightType: 'variable-diff' };
}
