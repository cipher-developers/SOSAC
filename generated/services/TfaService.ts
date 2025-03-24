/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { CreateTfaDto } from '../models/CreateTfaDto';
import type { TFAResponseType } from '../models/TFAResponseType';
import type { VerifyOTPDTO } from '../models/VerifyOTPDTO';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class TfaService {
    /**
     * @param requestBody
     * @returns TFAResponseType
     * @throws ApiError
     */
    public static tfaControllerCreate(
        requestBody: CreateTfaDto,
    ): CancelablePromise<TFAResponseType> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/tfa',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @param requestBody
     * @returns any
     * @throws ApiError
     */
    public static tfaControllerVerifyOtp(
        requestBody: VerifyOTPDTO,
    ): CancelablePromise<any> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/tfa/verifyotp',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
}
