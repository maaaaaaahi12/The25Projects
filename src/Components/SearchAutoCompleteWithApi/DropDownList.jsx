export function DropDownList({ data, handleClick }) {
  console.log(data);
  return (
    <ul>
      {data.length === 0 ? (
        <p>No user Found !</p>
      ) : (
        data.map((item) => (
          <li key={item} onClick={handleClick}>
            {item}
          </li>
        ))
      )}
    </ul>
  );
}
