/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { PointsOfContact } from './PointsOfContact';
export type UpdateUserDTO = {
    /**
     * User Address
     */
    address: string;
    /**
     * Main phone number
     */
    phoneNumber: string;
    /**
     * User nmae
     */
    name: string;
    pointsOfContact: Array<PointsOfContact>;
};

