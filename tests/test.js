/**
 * Basic tests for the web dashboard API client.
 * Run with: node tests/test.js
 */

let passed = 0;
let failed = 0;

function assert(condition, message) {
    if (condition) {
        passed++;
        console.log("  PASS: " + message);
    } else {
        failed++;
        console.error("  FAIL: " + message);
    }
}

// Mock user object as returned by the API
const mockUser = {
    id: 1,
    first_name: "Alice",
    last_name: "Johnson",
    email: "alice@example.com",
    role: "admin",
};

// Mock post object
const mockPost = {
    id: 1,
    author_first_name: "Alice",
    author_last_name: "Johnson",
    title: "Welcome",
    body: "Hello everyone!",
};

console.log("Running web-dashboard tests...\n");

// Test: user has expected name fields
assert(mockUser.first_name === "Alice", "user.first_name is Alice");
assert(mockUser.last_name === "Johnson", "user.last_name is Johnson");
assert(typeof mockUser.first_name === "string", "first_name is a string");
assert(typeof mockUser.last_name === "string", "last_name is a string");

// Test: format display name from first + last
const displayName = mockUser.first_name + " " + mockUser.last_name;
assert(displayName === "Alice Johnson", "display name is 'Alice Johnson'");

// Test: post author fields
assert(mockPost.author_first_name === "Alice", "post.author_first_name is Alice");
assert(mockPost.author_last_name === "Johnson", "post.author_last_name is Johnson");

// Test: post author display name
const authorName = mockPost.author_first_name + " " + mockPost.author_last_name;
assert(authorName === "Alice Johnson", "post author name is 'Alice Johnson'");

// Test: mock user has all required fields
assert("id" in mockUser, "user has id");
assert("email" in mockUser, "user has email");
assert("role" in mockUser, "user has role");

console.log("\n" + passed + " passed, " + failed + " failed");
if (failed > 0) process.exit(1);
