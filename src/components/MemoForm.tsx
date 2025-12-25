// src/components/MemoForm.tsx
import React, { useState } from "react";

interface MemoFormProps {
    onAdd: (text: string) => void;
}

const MemoForm: React.FC<MemoFormProps> = ({ onAdd }) => {
    const [text, setText] = useState("");

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (text.trim()) {
            onAdd(text);
            setText("");
        }
    };

    return (
        <form onSubmit={handleSubmit}>
            <input
                type="text"
                value={text}
                onChange={(e) => setText(e.target.value)}
                placeholder="Add a new memo"
            />
            <button type="submit">Add</button>
        </form>
    );
};

export default MemoForm;