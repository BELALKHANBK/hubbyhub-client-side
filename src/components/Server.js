/* const BASE_URL =
    import.meta.env.VITE_API_URL || "https://hobbyhub-pi.vercel.app";

export const createGroup = (groupData) =>
    fetch(`${BASE_URL}/groups`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(groupData),
    }).then(res => res.json());

export const getAllGroups = () =>
    fetch(`${BASE_URL}/groups`).then(res => res.json());

export const getMyGroups = (email) =>
    fetch(`${BASE_URL}/my-groups?email=${encodeURIComponent(email)}`)
    .then(res => res.json());

export const deleteGroup = (id) =>
    fetch(`${BASE_URL}/groups/${id}`, { method: "DELETE" }).then(res => res.json());

export const updateGroup = (id, updatedData) =>
    fetch(`${BASE_URL}/groups/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(updatedData),
    }).then(res => res.json()); */