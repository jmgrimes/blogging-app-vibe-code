import React, { useState } from "react"
import { Post } from "../types"

interface PostsListProps {
  posts: Post[]
  onPostSelect: (post: Post) => void
}

const PostsList: React.FC<PostsListProps> = ({ posts, onPostSelect }) => {
  const [sortBy, setSortBy] = useState<"id" | "name" | null>(null)

  const sortedPosts = [...posts].sort((a, b) => {
    if (sortBy === "id") return a.id.localeCompare(b.id)
    if (sortBy === "name") return a.fullName.localeCompare(b.fullName)
    return 0
  })

  return (
    <div className="mt-5">
      <h3>All Posts</h3>
      <div className="mb-3">
        <button
          className="btn btn-outline-secondary me-2"
          onClick={() => setSortBy("name")}
        >
          Sort by Name
        </button>
        <button
          className="btn btn-outline-secondary me-2"
          onClick={() => setSortBy("id")}
        >
          Sort by Post ID
        </button>
        <button
          className="btn btn-outline-secondary"
          onClick={() => setSortBy(null)}
        >
          Clear Sort
        </button>
      </div>
      <table className="table table-striped table-hover">
        <thead className="table-dark">
          <tr>
            <th>Full Name</th>
            <th>Post ID</th>
            <th>Title</th>
            <th>Created At</th>
          </tr>
        </thead>
        <tbody>
          {sortedPosts.map((post) => (
            <tr
              key={post.id}
              onClick={() => onPostSelect(post)}
              style={{ cursor: "pointer" }}
            >
              <td>{post.fullName}</td>
              <td>{post.id}</td>
              <td>{post.title}</td>
              <td>{new Date(post.createdAt).toLocaleString()}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default PostsList
