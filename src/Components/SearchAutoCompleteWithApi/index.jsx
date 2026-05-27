import { useEffect, useState } from "react";
import { DropDownList } from "./DropDownList";

export function SearchAutoCompleteWithApi() {
  const [loading, setLoading] = useState(false);
  const [searchInput, setSearchInput] = useState("");
  const [userData, setUserData] = useState(null);
  const [error, setError] = useState(null);
  const [filteredUser, setFilteredUser] = useState([]);
  const [showDropdown, setShowDropdown] = useState(false);

  function HandleInput(e) {
    const value = e.target.value;
    setSearchInput(value);
    if (value.length > 1) {
      setShowDropdown(true);
      const filtered = userData?.filter((user) =>
        user.toLowerCase().includes(value.toLowerCase()),
      );
      setFilteredUser(filtered);
    } else {
      setShowDropdown(false);
      setFilteredUser([]);
    }
  }
  function handleClick(e) {
    const value = e.target.innerText;
    setSearchInput(value);
    setShowDropdown(false);
  }

  useEffect(() => {
    async function FetchUser() {
      try {
        setLoading(true);
        const res = await fetch("https://dummyjson.com/users");
        const data = await res.json();
        setUserData(data?.users?.map((user) => user.firstName));
        setLoading(false);
      } catch (e) {
        setLoading(false);
        console.error(e.message);
        setError(e.message);
      }
    }
    FetchUser();
  }, []);
  console.log(userData);
  return (
    <div>
      <h1>Search Auto Complete With API</h1>

      {loading ? (
        <p>Loading...</p>
      ) : (
        <input
          placeholder="Search with userName....."
          onChange={HandleInput}
          value={searchInput}
        />
      )}
      {showDropdown && (
        <DropDownList data={filteredUser} handleClick={handleClick} />
      )}
    </div>
  );
}
