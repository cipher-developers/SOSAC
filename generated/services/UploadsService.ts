/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { UploadsResponse } from '../models/UploadsResponse';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class UploadsService {
    /**
     * @param formData Upload an avatar image for the chatbot
     * @returns UploadsResponse Avatar uploaded successfully
     * @returns any
     * @throws ApiError
     */
    public static uploadsControllerUploadAvatar(
        formData: {
            file?: Blob;
        },
    ): CancelablePromise<UploadsResponse | any> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/v1/uploads/{userId}/avatar',
            formData: formData,
            mediaType: 'multipart/form-data',
        });
    }
}
