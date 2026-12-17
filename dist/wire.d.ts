import type { FFResponse } from "@wxn0brp/falcon-frame";
export declare enum Codes {
    INVALID_DB = "Invalid data center.",
    TYPE_REQ = "type is required",
    INVALID_TYPE = "invalid type",
    ACCESS_DENIED = "access denied",
    QUERY_REQ = "query is required",
    QUERY_REQ_OBJ = "query must be an object",
    COLLECTION_REQ = "collection is required",
    INVALID_COLLECTION = "invalid collection",
    COLLECTIONS_REQ = "collections is required",
    TRANSACTION_REQ = "transaction is required",
    INVALID_TRANSACTION = "invalid or expired transaction",
    COLLECTION_NOT_IN_TRANSACTION = "collection is not part of the transaction"
}
export declare class Response {
    err: boolean;
    result?: any;
    msg?: Codes | string;
    code?: number;
    errorCode?: string;
    suggestion?: string;
    context?: Record<string, unknown>;
    e(msg: Codes | string, code?: number): this;
    r(result: any): this;
    error(err: unknown, code?: number): this;
    ff(res: FFResponse): void;
}
export interface ErrorWire {
    err: true;
    msg: string;
    code?: string;
    suggestion?: string;
    context?: Record<string, unknown>;
}
export declare function errorWire(err: unknown): ErrorWire;
