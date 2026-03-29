import { Controller, Post, Body, Get, Delete, Put, Param } from '@nestjs/common';
import { UsersService } from './users.service';

@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Post()
  createUser(@Body() body: any) {
    return this.usersService.createUser(body);
  }

  @Get()
  getUsers() {
    return this.usersService.getUsers();
  }

  @Delete(':index')
  deleteUser(@Param('index') index: number) {
    return this.usersService.deleteUser(Number(index)); 
  }

  @Put(':index')
  updateUser(@Param('index') index: number, @Body() body: any) {
    return this.usersService.updateUser(Number(index), body); 
  }
}