/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { CreateTfaDto } from '../models/CreateTfaDto';
import type { TfaReturnType } from '../models/TfaReturnType';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class TfaService {
    /**
     * @param requestBody
     * @returns TfaReturnType
     * @throws ApiError
     */
    public static tfaControllerCreate(
        requestBody: CreateTfaDto,
    ): CancelablePromise<TfaReturnType> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/tfa',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
}
