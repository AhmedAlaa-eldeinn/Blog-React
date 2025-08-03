function Header() {
  return (
    <header
      className=" text-white py-4 mb-4"
      style={{ backgroundColor: "rgb(10, 2, 47)" }}
    >
      <div className="container text-center">
        <h1 className="fw-bold">My Blog</h1>
        <p className="lead">Welcome to my personal blog!</p>
      </div>
    </header>
  );
}

export default Header;
