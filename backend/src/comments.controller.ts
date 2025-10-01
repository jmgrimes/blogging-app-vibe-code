import { Controller, Post, Get, Body, Param } from "@nestjs/common"
import { DataService } from "./data.service"
import { CreateCommentDto } from "./create-comment.dto"

@Controller("comments")
export class CommentsController {
  constructor(private dataService: DataService) {}

  @Post()
  async createComment(@Body() createCommentDto: CreateCommentDto) {
    return this.dataService.createComment(
      createCommentDto.postId,
      createCommentDto.userName,
      createCommentDto.body
    )
  }

  @Get(":postId")
  async getComments(@Param("postId") postId: string) {
    return this.dataService.getComments(postId)
  }
}
