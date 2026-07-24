import { Service, signal } from '@angular/core';
export type HistoryEntry = {
  expression: string;
  result: number | string;
  timestamp: number;
};

@Service()
export class HistoryService {
  private readonly STORAGE_KEY = 'calc_history_data';

  // Initialize signal with data from localStorage or empty array
  private historyState = signal<HistoryEntry[]>(this.loadFromStorage());

  // Public read-only signal
  readonly history = this.historyState.asReadonly();

  addEntry(expression: string, result: number | string) {
    const newEntry: HistoryEntry = { expression, result, timestamp: Date.now() };

    // Add to start and limit to 20
    const updatedHistory = [newEntry, ...this.historyState()].slice(0, 10);

    this.historyState.set(updatedHistory);
    this.saveToStorage(updatedHistory);
  }

  clearHistory() {
    this.historyState.set([]);
    localStorage.removeItem(this.STORAGE_KEY);
  }

  private saveToStorage(data: HistoryEntry[]) {
    localStorage.setItem(this.STORAGE_KEY, JSON.stringify(data));
  }

  private loadFromStorage(): HistoryEntry[] {
    const stored = localStorage.getItem(this.STORAGE_KEY);
    return stored ? JSON.parse(stored) : [];
  }
}
