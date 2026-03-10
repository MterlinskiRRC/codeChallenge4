export type ErrorCode =
    | "TOKEN_NOT_FOUND"
    | "TOKEN_INVALID"
    | "ROLE_NOT_FOUND"
    | "INSUFFICIENT_ROLE";

export interface ApiErrorResponse {
    success: false;
    error: {
        message: string;
        code: ErrorCode;
    };
    timestamp: string;
}

export const buildError = (message: string, code: ErrorCode): ApiErrorResponse => ({
    success: false,
    error: { message, code },
    timestamp: new Date().toISOString(),
});
