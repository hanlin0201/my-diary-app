function ListItem({ item, handleDelete }) {
  return (
    <div
      style={{
        marginBottom: "12px",
        padding: "10px",
        border: "1px solid #ddd",
      }}
    >
      <p>{item.mood}</p>
      <p>{item.content || item.text}</p>
      <p>{item.time}</p>
      <button
        style={{ marginTop: "8px" }}
        onClick={() => handleDelete(item.id)}
      >
        删除
      </button>
    </div>
  );
}

export default ListItem;
