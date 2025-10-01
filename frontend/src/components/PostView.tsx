import React, { useState, useEffect } from "react"
import { Post, Comment } from "../types"

interface PostViewProps {
  post: Post
  onBack: () => void
}

const PostView: React.FC<PostViewProps> = ({ post, onBack }) => {
  const [comments, setComments] = useState<Comment[]>([])
  const [commentName, setCommentName] = useState("")
  const [commentBody, setCommentBody] = useState("")

  useEffect(() => {
    loadComments()
  }, [post.id])

  const loadComments = async () => {
    const response = await fetch(`http://localhost:3001/comments/${post.id}`)
    const commentsData = await response.json()
    setComments(commentsData)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!commentName.trim() || !commentBody.trim()) {
      alert("Name and comment are required")
      return
    }
    try {
      const response = await fetch("http://localhost:3001/comments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          postId: post.id,
          userName: commentName.trim(),
          body: commentBody.trim(),
        }),
      })
      if (!response.ok) {
        throw new Error("Failed to create comment")
      }
      setCommentName("")
      setCommentBody("")
      loadComments()
    } catch (error: any) {
      alert("Error creating comment: " + error.message)
    }
  }

  return (
    <div className="card mt-4">
      <div className="card-body">
        <button className="btn btn-secondary mb-3" onClick={onBack}>
          ← Back to Posts
        </button>
        <h2 className="card-title">{post.title}</h2>
        <p className="text-muted">
          <strong>By:</strong> {post.fullName} | <strong>ID:</strong> {post.id}
        </p>
        <p className="text-muted">
          <strong>Created:</strong> {new Date(post.createdAt).toLocaleString()}
        </p>
        <div className="mt-3">{post.body}</div>

        <h4 className="mt-4">Comments</h4>

        {comments.map((comment) => (
          <div key={comment.id} className="card mb-2">
            <div className="card-body py-2">
              <h6 className="card-subtitle mb-1 text-muted">
                {comment.userName} -{" "}
                {new Date(comment.createdAt).toLocaleString()}
              </h6>
              <p className="card-text mb-0">{comment.body}</p>
            </div>
          </div>
        ))}

        <form onSubmit={handleSubmit} className="mt-4">
          <div className="row">
            <div className="col-md-6">
              <div className="mb-3">
                <label className="form-label">Your Name:</label>
                <input
                  type="text"
                  className="form-control"
                  value={commentName}
                  onChange={(e) => setCommentName(e.target.value)}
                  required
                />
              </div>
              <div className="mb-3">
                <label className="form-label">Comment:</label>
                <textarea
                  className="form-control"
                  value={commentBody}
                  onChange={(e) => setCommentBody(e.target.value)}
                  required
                  rows={3}
                />
              </div>
              <button type="submit" className="btn btn-primary">
                Add Comment
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  )
}

export default PostView
