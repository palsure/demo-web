/**
 * Main application logic for the web dashboard.
 */

document.addEventListener("DOMContentLoaded", function () {
    loadUsers();
    loadPosts();
});

async function loadUsers() {
    const container = document.getElementById("users-list");
    try {
        const users = await fetchUsers();
        container.innerHTML = users
            .map(function (user) {
                return (
                    '<div class="card">' +
                    '<div class="card-name">' + user.first_name + " " + user.last_name + "</div>" +
                    '<div class="card-email">' + user.email + "</div>" +
                    '<div class="card-role">' + user.role + "</div>" +
                    "</div>"
                );
            })
            .join("");
    } catch (err) {
        container.innerHTML = '<div class="error">Failed to load users: ' + err.message + "</div>";
    }
}

async function loadPosts() {
    const container = document.getElementById("posts-list");
    try {
        const posts = await fetchPosts();
        container.innerHTML = posts
            .map(function (post) {
                return (
                    '<div class="card">' +
                    '<div class="card-title">' + post.title + "</div>" +
                    '<div class="card-author">by ' + post.author_first_name + " " + post.author_last_name + "</div>" +
                    '<div class="card-body">' + post.body + "</div>" +
                    "</div>"
                );
            })
            .join("");
    } catch (err) {
        container.innerHTML = '<div class="error">Failed to load posts: ' + err.message + "</div>";
    }
}
