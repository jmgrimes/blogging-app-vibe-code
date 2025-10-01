import { Controller, Post, Get, Body } from "@nestjs/common"
import { DataService } from "./data.service"
import { CreatePostDto } from "./create-post.dto"

@Controller("posts")
export class PostsController {
  constructor(private dataService: DataService) {}

  @Post()
  async createPost(@Body() createPostDto: CreatePostDto) {
    return this.dataService.createPost(
      createPostDto.userId,
      createPostDto.title,
      createPostDto.body
    )
  }

  @Get()
  async getPosts() {
    return this.dataService.getPosts()
  }
}
