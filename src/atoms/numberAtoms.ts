import { atom } from "jotai";

export type Operation = (a: number, b: number) => number;

export const currentValueAtom = atom(0);
export const currentOpValueAtom = atom(0);
export const currentOperationAtom = atom<Operation | undefined>(undefined);
