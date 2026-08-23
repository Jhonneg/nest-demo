import { Controller, Get, Query } from '@nestjs/common';
import { UserService } from './user.service';

@Controller('user')
export class UserController {
  constructor(private readonly userService: UserService) {}

  // Get /user
  @Get()
  getUsers(@Query('name') name: string) {
    return this.userService.getUsers(name);
  }
}
