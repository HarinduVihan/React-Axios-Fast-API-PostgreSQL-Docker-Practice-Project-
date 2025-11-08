export default function NavBar() {
  return (
    <>
      <div>
        <ul
          style={{
            display: "flex",
            gap: "100px",
            justifyContent: "center",
            width: "100%",
          }}
        >
          <li>
            <a href="/">View Products</a>
          </li>
          <li>
            <a href="/add">Add Products</a>
          </li>
          <li>
            <a href="/delete">Edit/Delete Products</a>
          </li>
        </ul>
      </div>
    </>
  );
}
