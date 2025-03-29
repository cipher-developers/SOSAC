/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
export type SignupDTO = {
    email: string;
    password: string;
    provider?: SignupDTO.provider;
};
export namespace SignupDTO {
    export enum provider {
        GOOGLE = 'google',
        EMAIL = 'email',
    }
}

