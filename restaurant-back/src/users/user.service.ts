import { ConflictException, Injectable, UnauthorizedException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { UserEntity } from './user-entity.js';
import { Repository } from 'typeorm';
import { LoginCredentials, PublicUser, User } from './user.js';
import { OrderDTO } from '../orders/order.js';
import { OrderEntity } from '../orders/order-entity.js';
import { createHash } from 'node:crypto';

@Injectable()
export class UserService {
  constructor(
    @InjectRepository(UserEntity)
    private readonly usersRepository: Repository<UserEntity>,
  ) {}

  hashPassword(password: string): string {
    return createHash('sha256').update(password, 'utf8').digest('hex');
  }

  async createAccount(user: User): Promise<UserEntity> {
    const existingAccount = await this.usersRepository.findOne({
      where: [{ pseudo: user.pseudo }, { password: user.password }],
    });

    if (existingAccount?.pseudo === user.pseudo) {
      throw new ConflictException('Ce pseudonyme est déjà utilisé');
    }

    if (existingAccount?.password === user.password) {
      throw new ConflictException('Ce mot de passe est déjà utilisé');
    }

    const account = new UserEntity();
    account.pseudo = user.pseudo;
    account.password = this.hashPassword(user.password);
    account.role = user.role;
    return this.usersRepository.save(account);
  }

  async login(credentials: LoginCredentials): Promise<PublicUser> {
    credentials.password = this.hashPassword(credentials.password);
    const account = await this.usersRepository.findOne({
      where: { pseudo: credentials.pseudo },
    });

    if (!account || account.password !== credentials.password) {
      throw new UnauthorizedException('Pseudo ou mot de passe incorrect');
    }

    return PublicUser.parse({
      id: account.id,
      pseudo: account.pseudo,
      role: account.role,
    });
  }
}
