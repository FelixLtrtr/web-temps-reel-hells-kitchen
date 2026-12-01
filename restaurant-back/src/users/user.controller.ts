import {
  Body,
  Controller,
  Post,
} from '@nestjs/common';
import { UserService } from './user.service.js';
import { LoginCredentials, User } from './user.js';

@Controller('users')
export class UserController {
  constructor(private readonly userService: UserService) {}

  @Post('createAccount')
  createAccount(@Body() user: User) {
    return this.userService.createAccount(user);
  }

  @Post('login')
  login(@Body() credentials: LoginCredentials) {
    return this.userService.login(credentials);
  }
}
