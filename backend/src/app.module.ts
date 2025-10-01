import { Module } from "@nestjs/common"
import { TypeOrmModule } from "@nestjs/typeorm"
import { UsersController } from "./users.controller"
import { PostsController } from "./posts.controller"
import { CommentsController } from "./comments.controller"
import { DataService } from "./data.service"
import { User } from "./user.entity"
import { Post } from "./post.entity"
import { Comment } from "./comment.entity"

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: "postgres",
      host: process.env.DB_HOST || "localhost",
      port: parseInt(process.env.DB_PORT) || 5432,
      username: process.env.DB_USERNAME || "postgres",
      password: process.env.DB_PASSWORD || "password",
      database: process.env.DB_NAME || "blog",
      entities: [User, Post, Comment],
      synchronize: true,
    }),
    TypeOrmModule.forFeature([User, Post, Comment]),
  ],
  controllers: [UsersController, PostsController, CommentsController],
  providers: [DataService],
})
export class AppModule {}
