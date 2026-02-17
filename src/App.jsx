import Header from "./components/Header";
import Content from "./components/Content";

function App() {
  const firstName = "Henry Yeoj";
  const surname = "Dela Cruz";
  const subjectCode = "CPEITEL3";

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        marginTop: "40px"
      }}
    >
      <Header firstName={firstName} surname={surname} />
      <Content subjectCode={subjectCode} />
    </div>
  );
}

export default App;
