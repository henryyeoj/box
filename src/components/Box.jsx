function Box({ subjectCode }) {
  return (
    <div
      style={{
        backgroundColor: "#FFC0CB",
        width: "300px",
        height: "300px",
        border: "2px solid black",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        fontWeight: "bold"
      }}
    >
      {subjectCode}
    </div>
  );
}

export default Box;
