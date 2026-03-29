import { Injectable } from '@nestjs/common';

@Injectable()
export class UsersService {
  private users: any[] = []; 

  createUser(data: any) {
    this.users.push(data);

    return {
      message: 'User added successfully',
      data,
    };
  }
  getUsers() {
  return this.users;
}

deleteUser(index: number) {
  this.users.splice(index, 1);
  return { message: 'User deleted' };
}

updateUser(index: number, data: any) {
  this.users[index] = data;
  return { message: 'User updated', data };
}
}