import { create } from "zustand";

export type Operation = (a: number, b: number) => number;

interface CalculatorState {
  currentValue: number;
  previousValue: number;
  operation: Operation | null;
  shouldReset: boolean;

  // Actions
  setCurrentValue: (value: number) => void;
  appendDigit: (digit: number) => void;
  setOperation: (operation: Operation) => void;
  compute: () => void;
  clear: () => void;
  clearEntry: () => void;
}

export const useCalculatorStore = create<CalculatorState>((set, get) => ({
  currentValue: 0,
  previousValue: 0,
  operation: null,
  shouldReset: false,

  setCurrentValue: (value) => {
    set({ currentValue: value, shouldReset: false });
  },

  appendDigit: (digit) => {
    const { currentValue, shouldReset } = get();

    if (shouldReset) {
      set({ currentValue: digit, shouldReset: false });
    } else {
      set({ currentValue: currentValue * 10 + digit });
    }
  },

  setOperation: (operation) => {
    const { currentValue, previousValue, operation: currentOp } = get();

    if (currentOp !== null) {
      const result = currentOp(previousValue, currentValue);
      set({
        previousValue: result,
        currentValue: result,
        operation: operation,
        shouldReset: true,
      });
    } else {
      set({
        previousValue: currentValue,
        operation: operation,
        shouldReset: true,
      });
    }
  },

  compute: () => {
    const { currentValue, previousValue, operation } = get();

    if (operation !== null) {
      const result = operation(previousValue, currentValue);
      set({
        currentValue: result,
        previousValue: result,
        operation: null,
        shouldReset: true,
      });
    }
  },

  clear: () => {
    set({
      currentValue: 0,
      previousValue: 0,
      operation: null,
      shouldReset: false,
    });
  },

  clearEntry: () => {
    set({ currentValue: 0 });
  },
}));
