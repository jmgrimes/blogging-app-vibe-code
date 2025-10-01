export interface User {
  id: string
  firstName: string
  lastName: string
}

export interface Post {
  id: string
  userId: string
  fullName: string
  title: string
  body: string
  createdAt: string
}

export interface Comment {
  id: string
  postId: string
  userName: string
  body: string
  createdAt: string
}
