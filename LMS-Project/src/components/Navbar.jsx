function Navbar({ setPage }) {
  return (
    <div className="navbar">
      <button onClick={() => setPage("home")}>Home</button>
      <button onClick={() => setPage("login")}>Login</button>
      <button onClick={() => setPage("courses")}>Courses</button>
      <button onClick={() => setPage("add")}>Add Course</button>
    </div>
  );
}

export default Navbar;