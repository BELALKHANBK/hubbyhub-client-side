
import { useEffect, useState } from "react";

const JoinGroup = () => {
  const [joinedGroups, setJoinedGroups] = useState([]);

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("joinedGroups")) || [];
    setJoinedGroups(stored);
  }, []);

  const joinGroup = (group) => {
    const existing = JSON.parse(localStorage.getItem("joinedGroups")) || [];
    const updated = [...existing, group];
    localStorage.setItem("joinedGroups", JSON.stringify(updated));
    setJoinedGroups(updated);
  };

  return { joinedGroups, joinGroup };
};

export default JoinGroup;
