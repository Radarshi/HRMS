import { Controller, Post, Body, Get } from '@nestjs/common';
import { UserService } from './user.service';

@Controller('users')
export class UserController {
  constructor(private userService: UserService) {}

  @Post()
  createUser(@Body() body: { email: string; password: string }) {
    return this.userService.createUser(body);
  }

  @Get()
  listUsers() {
    return this.userService.listUsers();
  }
}
