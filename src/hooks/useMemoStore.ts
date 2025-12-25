// src/hooks/useMemoStore.ts
import { useState, useEffect } from "react";
import { Memo } from "../types";
import { saveMemos, loadMemos } from "../utils/storage";

export const useMemoStore = () => {
    const [memos, setMemos] = useState<Memo[]>([]);

    useEffect(() => {
        setMemos(loadMemos());
    }, []);

    const addMemo = (text: string) => {
        const newMemo = { id: Date.now(), text };
        const updatedMemos = [...memos, newMemo];
        setMemos(updatedMemos);
        saveMemos(updatedMemos);
    };

    const deleteMemo = (id: number) => {
        const updatedMemos = memos.filter((memo) => memo.id !== id);
        setMemos(updatedMemos);
        saveMemos(updatedMemos);
    };

    const editMemo = (id: number, newText: string) => {
        const updatedMemos = memos.map((memo) =>
            memo.id === id ? { ...memo, text: newText } : memo
        );
        setMemos(updatedMemos);
        saveMemos(updatedMemos);
    };

    return { memos, addMemo, deleteMemo, editMemo };
};