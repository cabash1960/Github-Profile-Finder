import { FaGithubAlt } from "react-icons/fa";
import type { GitHubUser } from "../types/types";

export default function UserCard({ user }: { user: GitHubUser }) {
  return (
    <div className="user-card">
      <img src={user.avatar_url} alt={user.name} className="avatar" />
      <h2>{user.name || user.login}</h2>
      <p className="bio">{user.bio}</p>
      <a
        href={user.html_url}
        rel="noopener noreferrer"
        target="_blank"
        className="profile-btn"
      >
        <FaGithubAlt />
        View GitHub Profile
      </a>
    </div>
  );
}
