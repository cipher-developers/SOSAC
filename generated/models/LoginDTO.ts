/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
export type LoginDTO = {
    email: string;
    name?: string;
    password: string;
    token?: string;
    verifiyotp?: string;
    provider: LoginDTO.provider;
};
export namespace LoginDTO {
    export enum provider {
        GOOGLE = 'google',
        EMAIL = 'email',
    }
}

