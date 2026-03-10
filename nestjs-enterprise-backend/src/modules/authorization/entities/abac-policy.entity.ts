import { Entity, Column } from 'typeorm';
import { BaseEntity } from '../../../database/entities/base.entity';

/**
 * ABAC Policy entity - defines attribute-based access rules.
 * Policies are evaluated dynamically at runtime.
 */
@Entity({ name: 'abac_policies', schema: 'auth' })
export class AbacPolicy extends BaseEntity {
  @Column({ type: 'varchar', length: 200 })
  name: string;

  @Column({ type: 'text', nullable: true })
  description: string;

  @Column({ type: 'varchar', length: 100 })
  resource: string; // e.g. 'deal', 'project', 'document'

  @Column({ type: 'varchar', length: 50 })
  action: string; // e.g. 'read', 'update', 'delete'

  @Column({ type: 'jsonb' })
  conditions: Record<string, any>;
  /*
    Example conditions:
    {
      "role": ["admin", "manager"],
      "tenantMatch": true,        // user.tenantId must match resource.tenantId
      "ownerOnly": false,         // only the owner can perform this action
      "planRequired": "pro"       // tenant must be on specific plan
    }
  */

  @Column({ default: true })
  isActive: boolean;
}
