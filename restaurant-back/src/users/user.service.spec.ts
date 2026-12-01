import { UnauthorizedException } from '@nestjs/common';
import type { Repository } from 'typeorm';
import { UserEntity } from './user-entity.js';
import { UserService } from './user.service.js';

describe('UserService.login', () => {
  const usersRepository = {
    findOne: vi.fn(),
  };
  const userService = new UserService(
    usersRepository as unknown as Repository<UserEntity>,
  );
  const account = {
    pseudo: 'maria',
    password: 'secret',
    role: 'Serveur',
  } as UserEntity;

  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('returns the pseudo and role without the password for valid credentials', async () => {
    usersRepository.findOne.mockResolvedValue(account);

    await expect(
      userService.login({ pseudo: 'maria', password: 'secret' }),
    ).resolves.toEqual({ pseudo: 'maria', role: 'Serveur' });
  });

  it('rejects credentials that do not match an account', async () => {
    usersRepository.findOne.mockResolvedValue(account);

    await expect(
      userService.login({ pseudo: 'maria', password: 'incorrect' }),
    ).rejects.toBeInstanceOf(UnauthorizedException);
  });

  it('rejects an unknown pseudo', async () => {
    usersRepository.findOne.mockResolvedValue(null);

    await expect(
      userService.login({ pseudo: 'unknown', password: 'secret' }),
    ).rejects.toBeInstanceOf(UnauthorizedException);
  });
});
