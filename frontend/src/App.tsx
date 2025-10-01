import { useState, useEffect } from "react"
import Registration from "./components/Registration"
import CreatePost from "./components/CreatePost"
import PostsList from "./components/PostsList"
import PostView from "./components/PostView"
import { User, Post } from "./types"

function App() {
  const [user, setUser] = useState<User | null>(null)
  const [posts, setPosts] = useState<Post[]>([])
  const [selectedPost, setSelectedPost] = useState<Post | null>(null)

  const loadPosts = async () => {
    const response = await fetch("http://localhost:3001/posts")
    const postsData = await response.json()
    setPosts(postsData)
  }

  const handlePostSelect = (post: Post) => {
    setSelectedPost(post)
  }

  const handleBackToPosts = () => {
    setSelectedPost(null)
  }

  useEffect(() => {
    loadPosts()
  }, [])

  return (
    <div className="container mt-4">
      <h1 className="mb-4">Blog App</h1>

      {!user ? (
        <Registration onRegister={setUser} />
      ) : (
        <CreatePost user={user} onPostCreated={loadPosts} />
      )}

      {selectedPost ? (
        <PostView post={selectedPost} onBack={handleBackToPosts} />
      ) : (
        <PostsList posts={posts} onPostSelect={handlePostSelect} />
      )}
    </div>
  )
}

export default App
