function Input({ inputValue, setInputValue, handleAdd }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
      <input
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
        placeholder="有什么开心的事？"
        style={{ width: "100%", padding: "10px", boxSizing: "border-box" }}
      />
      <button onClick={handleAdd} style={{ padding: "10px" }}>
        添加
      </button>
    </div>
  );
}

export default Input;
