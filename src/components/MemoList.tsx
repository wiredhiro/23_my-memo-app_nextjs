// src/components/MemoList.tsx
import React from "react";
import { Memo } from "../types";

interface MemoListProps {
    memos: Memo[];
    onDelete: (id: number) => void;
    onEdit: (id: number, newText: string) => void;
}

const MemoList: React.FC<MemoListProps> = ({ memos, onDelete, onEdit }) => {
    return (
        <ul>
            {memos.map((memo) => (
                <li key={memo.id}>
                    <input
                        type="text"
                        defaultValue={memo.text}
                        onBlur={(e) => onEdit(memo.id, e.target.value)}
                    />
                    <button onClick={() => onDelete(memo.id)}>Delete</button>
                </li>
            ))}
        </ul>
    );
};

export default MemoList;