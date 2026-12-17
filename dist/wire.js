import { ErrorCodes, isValtheraError } from "@wxn0brp/db-core";
export var Codes;
(function (Codes) {
    Codes["INVALID_DB"] = "Invalid data center.";
    Codes["TYPE_REQ"] = "type is required";
    Codes["INVALID_TYPE"] = "invalid type";
    Codes["ACCESS_DENIED"] = "access denied";
    Codes["QUERY_REQ"] = "query is required";
    Codes["QUERY_REQ_OBJ"] = "query must be an object";
    Codes["COLLECTION_REQ"] = "collection is required";
    Codes["INVALID_COLLECTION"] = "invalid collection";
    Codes["COLLECTIONS_REQ"] = "collections is required";
    Codes["TRANSACTION_REQ"] = "transaction is required";
    Codes["INVALID_TRANSACTION"] = "invalid or expired transaction";
    Codes["COLLECTION_NOT_IN_TRANSACTION"] = "collection is not part of the transaction";
})(Codes || (Codes = {}));
export class Response {
    err;
    result;
    msg;
    code;
    errorCode;
    suggestion;
    context;
    e(msg, code = 400) {
        this.err = true;
        this.msg = msg;
        this.code = code;
        this.errorCode = ErrorCodes.QUERY_INVALID;
        return this;
    }
    r(result) {
        this.err = false;
        this.result = result;
        return this;
    }
    error(err, code = 500) {
        this.err = true;
        this.msg = err?.message ?? String(err);
        this.code = code;
        if (isValtheraError(err)) {
            this.errorCode = err.code;
            this.suggestion = err.suggestion;
            this.context = err.context;
        }
        return this;
    }
    ff(res) {
        const response = {
            err: this.err,
        };
        if (this.code)
            res.status(this.code);
        if (this.msg)
            response.msg = this.msg;
        if (this.errorCode)
            response.code = this.errorCode;
        if (this.suggestion)
            response.suggestion = this.suggestion;
        if (this.context)
            response.context = this.context;
        if (this.result !== undefined)
            response.result = this.result;
        return res.json(response);
    }
}
export function errorWire(err) {
    const response = {
        err: true,
        msg: err?.message ?? String(err),
    };
    if (isValtheraError(err)) {
        response.code = err.code;
        response.suggestion = err.suggestion;
        response.context = err.context;
    }
    return response;
}
