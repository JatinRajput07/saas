/**
 * Base command class. All commands should extend this.
 *
 * Example usage:
 *   export class CreateUserCommand extends BaseCommand {
 *     constructor(
 *       public readonly email: string,
 *       public readonly name: string,
 *       userId?: string,
 *       tenantId?: string,
 *     ) {
 *       super(userId, tenantId);
 *     }
 *   }
 */
export abstract class BaseCommand {
    public readonly timestamp: Date;

    constructor(
        public readonly userId?: string,
        public readonly tenantId?: string,
    ) {
        this.timestamp = new Date();
    }
}
