export interface DiffLine {
  lineNumber: number;
  content: string;
  type: 'match' | 'variable-diff' | 'case-diff' | 'empty';
}
