// src/utils/storage.ts
import { Memo } from "../types";

export const saveMemos = (memos: Memo[]) => {
    localStorage.setItem("memos", JSON.stringify(memos));
};

export const loadMemos = (): Memo[] => {
    const memos = localStorage.getItem("memos");
    return memos ? JSON.parse(memos) : [];
};