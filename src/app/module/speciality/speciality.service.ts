import { Speciality } from "../../../generated/prisma/client";
import { prisma } from "../../lib/prisma";

const createSpeciality = async (payload: Speciality): Promise<Speciality> => {
    try {
        const speciality = await prisma.speciality.create({
            data: payload,
        });

        return speciality;
    } catch (err) {
        console.log(err);
        throw err;
    }
}

const getAllSpecialities = async (): Promise<Speciality[]> => {
    try {
        const specialities = await prisma.speciality.findMany();
        return specialities;
    } catch (err) {
        console.log(err);
        throw err;
    }
}

const deleteSpeciality = async (id: string): Promise<Speciality> => {
    try {
        const speciality = await prisma.speciality.delete({ where: { id } });
        return speciality;
    } catch (err) {
        console.log(err);
        throw err;
    }
}

const updateSpeciality = async (id: string, payload: Partial<Speciality>): Promise<Speciality> => {
    try {
        const updatedData: Partial<Speciality> = {};

        if (payload.title !== undefined) updatedData.title = payload.title;
        if (payload.description !== undefined) updatedData.description = payload.description;
        if (payload.icon !== undefined) updatedData.icon = payload.icon;
        if (payload.isDeleted !== undefined) updatedData.isDeleted = payload.isDeleted;

        const speciality = await prisma.speciality.update({
            where: { id },
            data: updatedData,
        });
        return speciality;
    } catch (err) {
        console.log(err);
        throw err;
    }
}

export const SpecialityService = {
    createSpeciality,
    getAllSpecialities,
    deleteSpeciality,
    updateSpeciality,
}