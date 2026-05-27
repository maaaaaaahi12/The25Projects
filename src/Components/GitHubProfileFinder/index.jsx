import { useState } from "react";
import { User } from "./user";

export function GitHubProfileFinder() {
  const [searchInput, setSearchInput] = useState("");
  const [userData, setUserData] = useState(null);
  const [loading, setLoading] = useState(false);

  async function fetchUser() {
    if (!searchInput.trim()) return;

    try {
      setLoading(true);

      const res = await fetch(`https://api.github.com/users/${searchInput}`);

      if (!res.ok) throw new Error("API error");

      const data = await res.json();
      console.log(data);

      setUserData(data || null);
    } catch (e) {
      console.error(e.message);
      setUserData(null);
    } finally {
      setLoading(false);
      setSearchInput("");
    }
  }
  console.log(userData);

  return (
    <div>
      <input
        placeholder="Search GitHub username"
        value={searchInput}
        onChange={(e) => setSearchInput(e.target.value)}
      />

      <button onClick={() => setTimeout(fetchUser, 500)}>Search</button>

      {loading && <h2>Loading...</h2>}
      {!loading && !userData && <h2>User not found</h2>}

      {userData && <User user={userData} />}
    </div>
  );
}
