/**
 * Base query class. All queries should extend this.
 */
export abstract class BaseQuery {
    constructor(
        public readonly userId?: string,
        public readonly tenantId?: string,
    ) { }
}
