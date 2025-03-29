/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { UpdateProfile } from '../models/UpdateProfile';
import type { UpdateUserDTO } from '../models/UpdateUserDTO';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class UserService {
    /**
     * @param requestBody
     * @returns UpdateProfile
     * @throws ApiError
     */
    public static userControllerUpdate(
        requestBody: UpdateUserDTO,
    ): CancelablePromise<UpdateProfile> {
        return __request(OpenAPI, {
            method: 'PUT',
            url: '/api/v1/user',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
}
