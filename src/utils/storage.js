export function loadNotes() {
  const data = localStorage.getItem("notes");
  return data ? JSON.parse(data) : [];
}

export function saveNotes(list) {
  localStorage.setItem("notes", JSON.stringify(list));
}
