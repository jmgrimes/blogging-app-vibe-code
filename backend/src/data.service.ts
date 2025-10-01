import { Injectable } from "@nestjs/common"
import { InjectRepository } from "@nestjs/typeorm"
import { Repository } from "typeorm"
import { User } from "./user.entity"
import { Post } from "./post.entity"
import { Comment } from "./comment.entity"

@Injectable()
export class DataService {
  constructor(
    @InjectRepository(User)
    private userRepository: Repository<User>,
    @InjectRepository(Post)
    private postRepository: Repository<Post>,
    @InjectRepository(Comment)
    private commentRepository: Repository<Comment>
  ) {}

  async createUser(firstName: string, lastName: string): Promise<User> {
    const user = this.userRepository.create({ firstName, lastName })
    return this.userRepository.save(user)
  }

  async getUser(id: string): Promise<User | null> {
    return this.userRepository.findOne({ where: { id } })
  }

  async createPost(userId: string, title: string, body: string): Promise<Post> {
    const user = await this.getUser(userId)
    if (!user) throw new Error("User not found")

    const post = this.postRepository.create({
      userId,
      fullName: `${user.firstName} ${user.lastName}`,
      title,
      body,
    })
    return this.postRepository.save(post)
  }

  async getPosts(): Promise<Post[]> {
    return this.postRepository.find({ order: { createdAt: "DESC" } })
  }

  async createComment(
    postId: string,
    userName: string,
    body: string
  ): Promise<Comment> {
    const comment = this.commentRepository.create({ postId, userName, body })
    return this.commentRepository.save(comment)
  }

  async getComments(postId: string): Promise<Comment[]> {
    return this.commentRepository.find({
      where: { postId },
      order: { createdAt: "ASC" },
    })
  }
}
