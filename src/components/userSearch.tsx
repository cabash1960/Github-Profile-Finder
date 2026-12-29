import { useQuery } from "@tanstack/react-query";
import { useEffect, useState } from "react";
import { fetchGitHubUser, searchGitHubUser } from "../api/github";
import UserCard from "./userCard";

import RecentSearch from "./recentSearch";
import { useDebounce } from "use-debounce";

import SuggestionDropdown from "./suggestionDropdown";

const UserSearch = () => {
  const [userName, setUserName] = useState("");
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [debouncedUser] = useDebounce(userName, 300);
  const [recentValues, setRecentValue] = useState<string[]>(() => {
    const stored = localStorage.getItem("recentUsers");
    return stored ? JSON.parse(stored) : [];
  });
  const [submittedUserName, setsubmittedUserName] = useState("");
  const { data, isLoading, isError, error, refetch } = useQuery({
    queryKey: ["users", submittedUserName],
    queryFn: () => fetchGitHubUser(submittedUserName),
    enabled: !!submittedUserName,
  });

  const {
    data: suggestedUser,
    isLoading: suggestionIsLoading,
    isError: suggestionIsError,
    error: suggestionError,
  } = useQuery({
    queryKey: ["github-suggestions", debouncedUser],
    queryFn: () => searchGitHubUser(debouncedUser),
    enabled: debouncedUser.length > 1,
  });

  useEffect(() => {
    localStorage.setItem("recentUsers", JSON.stringify(recentValues));
  }, [recentValues]);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const trimmed = userName.trim();
    if (!trimmed) return;
    setsubmittedUserName(trimmed);
    setRecentValue((prev) => {
      const update = [trimmed, ...prev.filter((u) => u !== trimmed)];
      return update.slice(0, 4);
    });
    setUserName("");
  }
  return (
    <div>
      <form onSubmit={handleSubmit} className="form">
        <div className="dropdown-wrapper">
          <input
            type="text"
            value={userName}
            onChange={(e) => {
              const val = e.target.value;
              setUserName(val);
              setShowSuggestions(val.trim().length > 1);
            }}
            placeholder="Enter Username"
          />
          {suggestionIsLoading && (
            <p className="status suggestions">Loading...</p>
          )}
          {suggestionIsError && (
            <p className="suggestions status error">
              {suggestionError.message}
            </p>
          )}
          <SuggestionDropdown
            show={showSuggestions}
            onSelect={(val) => {
              setUserName(val);
              setShowSuggestions(false);
              if (submittedUserName !== val) {
                setsubmittedUserName(val);
              } else {
                refetch();
              }

              setRecentValue((prev) => {
                const update = [val, ...prev.filter((u) => u !== val)];
                return update.slice(0, 4);
              });
            }}
            suggestions={suggestedUser}
          />
        </div>
        <button type="submit">Search</button>
      </form>
      {isLoading && <p className="status">Loading</p>}
      {isError && <p className="status error">{error.message}</p>}
      {data && <UserCard user={data} />}
      {recentValues.length > 0 && (
        <RecentSearch
          users={recentValues}
          onSelect={(user: string) => {
            setUserName(user);
            setsubmittedUserName(user);
          }}
        />
      )}
    </div>
  );
};

export default UserSearch;
