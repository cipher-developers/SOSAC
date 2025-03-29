/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { CreateTenantDTO } from '../models/CreateTenantDTO';
import type { TenantCreated } from '../models/TenantCreated';
import type { TenantUpdated } from '../models/TenantUpdated';
import type { UpdateTenantDTO } from '../models/UpdateTenantDTO';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class TenantService {
    /**
     * @param requestBody
     * @returns TenantCreated Tenant created successfully
     * @throws ApiError
     */
    public static tenantControllerCreateUserTenant(
        requestBody: CreateTenantDTO,
    ): CancelablePromise<TenantCreated> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/v1/tenant',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @param requestBody
     * @returns TenantUpdated Tenant Created Successfully
     * @throws ApiError
     */
    public static tenantControllerUpdateUserTenant(
        requestBody: UpdateTenantDTO,
    ): CancelablePromise<TenantUpdated> {
        return __request(OpenAPI, {
            method: 'PUT',
            url: '/api/v1/tenant',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
}
