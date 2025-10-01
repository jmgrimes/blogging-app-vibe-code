import React, { useState } from "react"
import { User } from "../types"

interface CreatePostProps {
  user: User
  onPostCreated: () => void
}

const CreatePost: React.FC<CreatePostProps> = ({ user, onPostCreated }) => {
  const [title, setTitle] = useState("")
  const [body, setBody] = useState("")

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!title.trim() || !body.trim()) {
      alert("Title and body are required")
      return
    }
    try {
      const response = await fetch("http://localhost:3001/posts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          userId: user.id,
          title: title.trim(),
          body: body.trim(),
        }),
      })
      if (!response.ok) {
        throw new Error("Failed to create post")
      }
      setTitle("")
      setBody("")
      onPostCreated()
    } catch (error: any) {
      alert("Error creating post: " + error.message)
    }
  }

  return (
    <div className="row">
      <div className="col-md-6">
        <div className="alert alert-success d-flex justify-content-between align-items-center">
          <h4 className="mb-0">
            Welcome, {user.firstName} {user.lastName}!
          </h4>
          <button
            className="btn btn-outline-danger btn-sm"
            onClick={() => window.location.reload()}
          >
            Logout
          </button>
        </div>

        <h3>Create New Post</h3>
        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label className="form-label">Title:</label>
            <input
              type="text"
              className="form-control"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
            />
          </div>
          <div className="mb-3">
            <label className="form-label">Body:</label>
            <textarea
              className="form-control"
              value={body}
              onChange={(e) => setBody(e.target.value)}
              required
              rows={4}
            />
          </div>
          <button type="submit" className="btn btn-success">
            Create Post
          </button>
        </form>
      </div>
    </div>
  )
}

export default CreatePost
