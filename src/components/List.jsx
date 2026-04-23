import ListItem from "./ListItem";

function List({ list, handleDelete }) {
  return (
    <div style={{ textAlign: "left" }}>
      {list.map((item) => (
        <ListItem key={item.id} item={item} handleDelete={handleDelete} />
      ))}
    </div>
  );
}

export default List;
