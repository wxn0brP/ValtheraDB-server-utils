export interface SerializedRegExp {
    source: string;
    flags?: string;
}
export declare function getQuery(req: {
    body?: any;
}): any;
export declare function serializeRegex<T>(search: T): T;
export declare function isSerializedRegExp(value: unknown): value is SerializedRegExp;
export declare function deserializeRegex<T>(search: T): T;
export declare function findUndefinedPaths(data: Record<string, any>): string[][];
export declare function restoreUndefined(query: any, paths: string[][]): void;
