import status from "http-status";
import z from "zod";
import { TErrorResponse, TErrorSources } from "../interface/error.interface";

export const handleZodError = (err: z.ZodError): TErrorResponse => {
    const statusCode = status.BAD_REQUEST;
    const message = "Zod Validation Error";
    const errorSources: TErrorSources[] = [];

    err.issues.forEach(issue => {
        errorSources.push({
            path: issue.path.join(" => "),
            message: issue.message
        })
    })

    return {
        success: false,
        message,
        errorSources,
        statusCode,
    }
}

//Zod Error Patttern
/*
 error.issues; 
/* [
  {
    expected: 'string',
    code: 'invalid_type',
    path: [ 'username' , 'password' ], => username password
    message: 'Invalid input: expected string'
  },
  {
    expected: 'number',
    code: 'invalid_type',
    path: [ 'xp' ],
    message: 'Invalid input: expected number'
  }
] 
*/