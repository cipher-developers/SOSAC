/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { UserType } from './UserType';
export type SignupReturnType = {
    /**
     * User information
     */
    user: UserType;
    /**
     * Authentication token
     */
    token: string;
    /**
     * One-time password for authentication
     */
    otp: string;
    /**
     * API message
     */
    apiMessage: string;
    /**
     * Status code
     */
    status: number;
};

