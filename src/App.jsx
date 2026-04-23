import { useEffect, useState } from "react";
import Input from "./components/Input";
import List from "./components/List";
import { loadNotes, saveNotes } from "./utils/storage";
import { isValidNote, createNote } from "./utils/note";
import Layout from "./components/Layout";
import { fetchDiaryMock } from "./services/api";

function App() {
  const [inputValue, setInputValue] = useState("");
  const [list, setList] = useState(() => loadNotes());
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    saveNotes(list); //此处的list和utils里的list不是同一个东西，utils里的只是一个参数名，现实中叫啥都可以
  }, [list]);

  useEffect(() => {
    async function loadRemoteData() {
      if (list.length > 0) return;

      try {
        setLoading(true);
        setError("");

        const data = await fetchDiaryMock();
        setList(data);
      } catch (err) {
        setError(err.message || "请求失败");
      } finally {
        setLoading(false);
      }
    }

    loadRemoteData();
  }, []);

  const handleAdd = () => {
    if (!isValidNote(inputValue)) return;

    const newNote = createNote(inputValue);

    setList([...list, newNote]);
    setInputValue("");
  };

  const handleDelete = (indexToDelete) => {
    const newList = list.filter((item) => item.id !== indexToDelete);
    setList(newList);
  };

  return (
    <Layout>
      <div style={{ flex: "1 1 320px" }}>
        <Input
          inputValue={inputValue}
          setInputValue={setInputValue}
          handleAdd={handleAdd}
        />
      </div>
      <div style={{ flex: "2 1 420px" }}>
        {loading && <p>加载中...</p>}
        {error && <p>出错了：{error}</p>}
        {!loading && !error && list.length === 0 && <p>暂无数据</p>}
        {!loading && !error && list.length > 0 && (
          <List list={list} handleDelete={handleDelete} />
        )}
      </div>
    </Layout>
  );
}

export default App;
