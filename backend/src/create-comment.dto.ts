import { IsNotEmpty, IsString } from "class-validator"

export class CreateCommentDto {
  @IsNotEmpty()
  @IsString()
  postId: string

  @IsNotEmpty()
  @IsString()
  userName: string

  @IsNotEmpty()
  @IsString()
  body: string
}
