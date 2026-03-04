import { Request, Response } from "express";
import { SpecialityService } from "./speciality.service";
import { catchAsync } from "../../shared/catchAsync";
import { sendResponse } from "../../shared/sendResponse";
import status from "http-status";


const createSpeciality = catchAsync(async (req: Request, res: Response) => {
    const speciality = await SpecialityService.createSpeciality(req.body);
    sendResponse(res, {
        httpStatusCode: status.CREATED,
        success: true,
        message: "Speciality created successfully",
        data: speciality
    });
});

const getAllSpecialities = catchAsync(async (req: Request, res: Response) => {
    const specialities = await SpecialityService.getAllSpecialities();

    sendResponse(res, {
        httpStatusCode: status.OK,
        success: true,
        message: "Specialities retrieved successfully",
        data: specialities
    });
});

const deleteSpeciality = catchAsync(async (req: Request, res: Response) => {
    const speciality = await SpecialityService.deleteSpeciality(req.params.id as string);

    sendResponse(res, {
        httpStatusCode: status.OK,
        success: true,
        message: "Speciality deleted successfully",
        data: speciality,
    });
});

const updateSpeciality = catchAsync(async (req: Request, res: Response) => {
    const speciality = await SpecialityService.updateSpeciality(req.params.id as string, req.body);

    sendResponse(res, {
        httpStatusCode: status.OK,
        success: true,
        message: "Speciality updated successfully",
        data: speciality,
    });
});


export const SpecialityController = {
    createSpeciality,
    getAllSpecialities,
    deleteSpeciality,
    updateSpeciality
}