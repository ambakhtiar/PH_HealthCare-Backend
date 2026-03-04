import { Response } from "express";

interface IResponsedata<T> {
    httpStatusCode: number;
    success: boolean;
    message: string;
    data?: T;
    error?: string;
}

export const sendResponse = <T>(res: Response, responseData: IResponsedata<T>) => {
    const { httpStatusCode, success, message, data, error } = responseData;

    res.status(httpStatusCode).json({
        success,
        message,
        data,
        error
    });
};