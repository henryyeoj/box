function Header({ firstName, surname }) {
  return (
    <h1
      style={{
        fontFamily: "serif",
        fontSize: "36px",
        marginBottom: "40px"
      }}
    >
      {firstName} {surname}
    </h1>
  );
}

export default Header;
