/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { ObjectId } from './ObjectId';
export type UserType = {
    loginId: ObjectId;
    email: string;
    name: string;
    phone: number;
    address: string;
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
    /**
     * Organization Name
     */
    organizationName: string;
    /**
     * Organization Logo URL
     */
    organizationLogo: string;
    /**
     * Number of Locations
     */
    numberOfLocations: string;
    /**
     * Website URL
     */
    websiteURL: string;
    _id: string;
    createdAt: string;
    updatedAt: string;
};

