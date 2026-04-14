import {
  Column,
  CreateDateColumn,
  Entity,
  Index,
  OneToMany,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';
import { UserCompany } from '../../user-companies/entities/user-company.entity';
import { RefreshToken } from '../../auth/entities/refresh-token.entity';

export type GlobalRole = 'super_admin' | 'admin' | 'usuario';

@Entity('users')
export class User {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column({ length: 120 })
  nome!: string;

  @Index({ unique: true })
  @Column({ length: 160 })
  email!: string;

  @Column({ name: 'senha_hash', length: 255 })
  senhaHash!: string;

  @Column({
    name: 'role_global',
    type: 'varchar',
    length: 20,
    default: 'usuario',
  })
  roleGlobal!: GlobalRole;

  @Column({ default: true })
  ativo!: boolean;

  @CreateDateColumn({ name: 'created_at' })
  createdAt!: Date;

  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt!: Date;

  @OneToMany(() => UserCompany, (uc) => uc.user)
  userCompanies!: UserCompany[];

  @OneToMany(() => RefreshToken, (rt) => rt.user)
  refreshTokens!: RefreshToken[];
}
