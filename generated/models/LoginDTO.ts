/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
export type LoginDTO = {
    name?: string;
    email: string;
    password: string;
    phone?: number;
    provider: LoginDTO.provider;
};
export namespace LoginDTO {
    export enum provider {
        GOOGLE = 'google',
        EMAIL = 'email',
    }
}

