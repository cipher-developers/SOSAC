/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { General } from '../models/General';
import type { UpdateUserDTO } from '../models/UpdateUserDTO';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class UserService {
    /**
     * @param requestBody
     * @returns General
     * @throws ApiError
     */
    public static userControllerUpdate(
        requestBody: UpdateUserDTO,
    ): CancelablePromise<General> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/user/profile',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
}
