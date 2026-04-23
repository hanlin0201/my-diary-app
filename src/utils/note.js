export function isValidNote(text) {
  return text.trim() !== "";
}
export function createNote(content) {
  return {
    id: Date.now(),
    content,
    mood: "馃槉",
    time: new Date().toLocaleString(),
  };
}
