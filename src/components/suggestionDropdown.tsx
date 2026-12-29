import type { GitHubUser } from "../types/types";

interface SuggestionDropdownProps {
  suggestions: GitHubUser[];
  show: boolean;
  onSelect: (username: string) => void;
}

export default function SuggestionDropdown({
  suggestions,
  show,
  onSelect,
}: SuggestionDropdownProps) {
  if (!show || suggestions?.length === 0) return null;
  return (
    <ul className="suggestions">
      {suggestions?.slice(0, 5).map((user: GitHubUser) => (
        <li key={user.login} onClick={() => onSelect(user.login)}>
          <img src={user.avatar_url} className="avatar-xs" alt={user.login} />
          {user.login}
        </li>
      ))}
    </ul>
  );
}
