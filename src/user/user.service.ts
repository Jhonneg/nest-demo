import { Injectable } from '@nestjs/common';

type User = { id: number; name: string };

@Injectable()
export class UserService {
  private users: User[] = [
    { id: 1, name: 'John Doe' },
    { id: 2, name: 'Jhonne' },
  ];

  getUsers(name?: string): User[] {
    if (!name) return this.users;
    const q = name.toLowerCase();
    return this.users.filter((u) => u.name.toLowerCase().includes(q));
  }
}
