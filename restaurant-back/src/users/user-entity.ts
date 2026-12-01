import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';
import type { UserData } from './user.js';

@Entity('users')
export class UserEntity implements UserData {
  @PrimaryGeneratedColumn()
  id: UserData['id'];

  @Column({
    type: 'varchar',
    unique: true,
  })
  pseudo: UserData['pseudo'];

  @Column({ type: 'varchar' })
  password: UserData['password'];

  @Column({ type: 'varchar' })
  role: UserData['role'];
}
