/**
 * API client for the cross-platform demo application.
 */

const API_BASE = "http://localhost:8000";

async function fetchUsers() {
    const response = await fetch(`${API_BASE}/users`);
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    return response.json();
}

async function fetchUser(userId) {
    const response = await fetch(`${API_BASE}/users/${userId}`);
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    return response.json();
}

async function createUser(firstName, lastName, email) {
    const response = await fetch(`${API_BASE}/users`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
            first_name: firstName,
            last_name: lastName,
            email: email,
        }),
    });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    return response.json();
}

async function fetchPosts() {
    const response = await fetch(`${API_BASE}/posts`);
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    return response.json();
}

function formatUserName(user) {
    return `${user.first_name} ${user.last_name}`;
}

function formatPostAuthor(post) {
    return `${post.author_first_name} ${post.author_last_name}`;
}

if (typeof module !== "undefined") {
    module.exports = { fetchUsers, fetchUser, createUser, fetchPosts, formatUserName, formatPostAuthor };
}
