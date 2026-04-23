function Layout({ children }) {
  return (
    <div style={{ maxWidth: "900px", margin: "40px auto", padding: "0 16px" }}>
      <h1>My Diary App</h1>
      <div
        style={{
          display: "flex",
          alignItems: "flex-start",
          gap: "24px",
          flexWrap: "wrap",
        }}
      >
        {children}
      </div>
    </div>
  );
}

export default Layout;
