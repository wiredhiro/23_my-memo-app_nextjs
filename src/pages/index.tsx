// src/pages/index.tsx
import { NextPage } from "next";
import MemoForm from "../components/MemoForm";
import MemoList from "../components/MemoList";
import { useMemoStore } from "../hooks/useMemoStore";

const Home: NextPage = () => {
    const { memos, addMemo, deleteMemo, editMemo } = useMemoStore();

    return (
        <div>
            <h1>Memo App</h1>
            <MemoForm onAdd={addMemo} />
            <MemoList memos={memos} onDelete={deleteMemo} onEdit={editMemo} />
        </div>
    );
};

export default Home;