import { useEffect, useState } from "react";

export function ScrollToptoBottomTask() {
  const [data, setData] = useState(null);
  useEffect(() => {
    async function fetchData() {
      const res = await fetch("https://dummyjson.com/products");
      const data = await res.json();
      setData(data.products);
    }
    fetchData();
  }, []);

  function handleBottom() {
    window.scrollTo({
      top: document.documentElement.scrollHeight,
      behavior: "smooth",
    });
  }
  function handleTop() {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  }
  return (
    <div>
      <h1>Scroll Top to Bottom Task</h1>
      <p>
        This is a simple task to scroll the page from top to bottom. You can use
        the window.scrollTo() method to achieve this. You can also use the
        setTimeout() method to create a delay between each scroll.
      </p>
      <button onClick={handleBottom}>Scroll TO Bottom</button>
      {data &&
        data.map((item) => (
          <div
            key={item.id}
            style={{ border: "1px solid black", margin: "10px" }}
          >
            <h2>{item.title}</h2>
            <p>{item.description}</p>
          </div>
        ))}
      <button onClick={handleTop}>Scroll TO Top</button>
    </div>
  );
}
