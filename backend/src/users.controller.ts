import { Controller, Post, Body } from "@nestjs/common"
import { DataService } from "./data.service"
import { CreateUserDto } from "./create-user.dto"

@Controller("users")
export class UsersController {
  constructor(private dataService: DataService) {}

  @Post("register")
  async register(@Body() createUserDto: CreateUserDto) {
    return this.dataService.createUser(
      createUserDto.firstName,
      createUserDto.lastName
    )
  }
}
