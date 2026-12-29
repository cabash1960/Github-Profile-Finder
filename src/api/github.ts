export async function fetchGitHubUser(user: string) {
  const res = await fetch(
    `${import.meta.env.VITE_GITHUB_API_URL}/users/${user}`,
  );
  if (!res.ok) throw new Error("User not found");
  const data = await res.json();
  return data;
}

export async function searchGitHubUser(query: string) {
  const res = await fetch(
    `${import.meta.env.VITE_GITHUB_API_URL}/search/users?q=${query}`,
  );
  if (!res.ok) throw new Error("User not found");
  const data = await res.json();
  return data.items;
}
