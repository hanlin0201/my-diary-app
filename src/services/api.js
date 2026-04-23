export async function fetchDiaryMock() {
  const response = await fetch("https://jsonplaceholder.typicode.com/posts");

  if (!response.ok) {
    throw new Error("鑾峰彇鏃ヨ妯℃嫙鏁版嵁澶辫触");
  }

  const data = await response.json();

  return data.slice(0, 5).map((item) => {
    return {
      id: item.id,
      content: item.title,
      mood: "馃槉",
      time: new Date().toLocaleString(),
    };
  });
}
