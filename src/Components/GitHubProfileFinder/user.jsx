export function User({ user }) {
  console.log(user);
  return (
    <div style={{ marginTop: "50px" }}>
      <img src={user.avatar_url} width="100" alt="Profile Pic" />
      <p>Name: {user.login}</p>
      <p>Created At: {user.created_at.split("T")[0]}</p>
      <a href={user.html_url} target="_blank">
        Click Here to View Profile
      </a>
      <p>Followers: {user.followers}</p>
      <p>Following: {user.following}</p>
    </div>
  );
}
