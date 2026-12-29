import { useQueryClient } from "@tanstack/react-query";
import { FaClock, FaUser } from "react-icons/fa6";
import { fetchGitHubUser } from "../api/github";

interface RecentSearchProps {
  users: string[];
  onSelect: (user: string) => void;
}

export default function RecentSearch({ users, onSelect }: RecentSearchProps) {
  const queryClient = useQueryClient();

  return (
    <div className="recent-searches">
      <div className="recent-header">
        <FaClock />
        <h3>Recent Searches</h3>
      </div>

      <ul>
        {users.map((user) => (
          <li key={user}>
            <button
              onClick={() => onSelect(user)}
              onMouseEnter={() => {
                queryClient.query({
                  queryKey: ["user", user],
                  queryFn: () => fetchGitHubUser(user),
                });
              }}
            >
              <FaUser /> {user}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
