"use client";
import { useEffect, useState } from "react";

export default function FetchPostsPage() {
    const [posts, setPosts] = useState<{ id: number; title: string; body: string }[]>([]);
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetch("/api/external")
            .then((res) => res.json())
            .then((data) => {
                if (data.success) {
                    setPosts(data.data);
                } else {
                    setError(data.message || "Failed to fetch posts.");
                }
            })
            .catch((err) => setError(err.message || "An unexpected error occurred."))
            .finally(() => setLoading(false));
    }, []);

    if (loading) {
        return <p>Loading...</p>;
    }

    if (error) {
        return <p>Error: {error}</p>;
    }

    return (
        <div>
            <h1>Posts</h1>
            {posts.length === 0 ? (
                <p>No posts found.</p>
            ) : (
                <ul>
                    {posts.map((post) => (
                        <li key={post.id}>{post.title}</li>
                    ))}
                </ul>
            )}
        </div>
    );
}
