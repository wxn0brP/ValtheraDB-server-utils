export interface ResolvedToken {
    token: string;
    wolf: boolean;
}
export declare function toWolfToken(token: string): string;
export declare function resolveRequestToken(req: {
    body?: {
        auth?: unknown;
    };
    headers?: Record<string, any>;
}): ResolvedToken | null;
