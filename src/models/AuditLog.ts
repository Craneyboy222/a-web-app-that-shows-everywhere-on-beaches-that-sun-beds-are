import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn } from 'typeorm';

@Entity('audit_logs')
export class AuditLog {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'varchar', length: 255 })
  action: string;

  @Column({ type: 'int' })
  userId: number;

  @Column({ type: 'jsonb', nullable: true })
  details: object;

  @CreateDateColumn()
  created_at: Date;
}
