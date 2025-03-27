/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { ObjectId } from './ObjectId';
export type UserType = {
    loginId: ObjectId;
    tenantId: ObjectId;
    email: string;
    name: string;
    /**
     * Profile Status
     */
    isProfileComplete: boolean;
    phone: number;
    address: string;
    role: UserType.role;
    profilePicture: string;
    /**
     * User Address
     */
    userAddress: string;
    /**
     * Main phone number
     */
    phoneNumber: string;
    /**
     * List of Points of Contact
     */
    pointsOfContact: Array<Record<string, any>>;
    _id: string;
    createdAt: string;
    updatedAt: string;
};
export namespace UserType {
    export enum role {
        MANAGER = 'MANAGER',
        RECEPTIONIST = 'RECEPTIONIST',
        CLINIC_OWNER = 'CLINIC_OWNER',
    }
}

