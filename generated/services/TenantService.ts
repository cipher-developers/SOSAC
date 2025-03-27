/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { GeneralResponse } from '../models/GeneralResponse';
import type { UpdateTenantDTO } from '../models/UpdateTenantDTO';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class TenantService {
    /**
     * @param requestBody
     * @returns GeneralResponse User Profile Complete Successfully
     * @throws ApiError
     */
    public static tenantControllerUpdateUserTenant(
        requestBody: UpdateTenantDTO,
    ): CancelablePromise<GeneralResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/v1/tenant/update',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @param requestBody
     * @returns GeneralResponse User Profile Complete Successfully
     * @throws ApiError
     */
    public static tenantControllerCreateUserTenant(
        requestBody: UpdateTenantDTO,
    ): CancelablePromise<GeneralResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/v1/tenant/create',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
}
