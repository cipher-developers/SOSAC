/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { GeneralResponse } from '../models/GeneralResponse';
import type { UpdateUserDTO } from '../models/UpdateUserDTO';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class UserService {
    /**
     * @param requestBody
     * @returns GeneralResponse User Profile Complete Successfully
     * @throws ApiError
     */
    public static userControllerUserUpdate(
        requestBody: UpdateUserDTO,
    ): CancelablePromise<GeneralResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/user/profile',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
}
