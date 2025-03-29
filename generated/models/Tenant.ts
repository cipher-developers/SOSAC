/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { ObjectId } from './ObjectId';
export type Tenant = {
    _id: ObjectId;
    createdAt: string;
    updatedAt: string;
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
    numberOfLocations: number;
    /**
     * Website URL
     */
    websiteURL: string;
};

