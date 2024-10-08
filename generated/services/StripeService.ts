/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { DetachPmDTO } from '../models/DetachPmDTO';
import type { StripePaymentMethodDTO } from '../models/StripePaymentMethodDTO';
import type { UpdatePaymentMethodDTO } from '../models/UpdatePaymentMethodDTO';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class StripeService {
    /**
     * @param requestBody
     * @returns any
     * @throws ApiError
     */
    public static stripeControllerAttachCard(
        requestBody: StripePaymentMethodDTO,
    ): CancelablePromise<any> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/v1/stripe/attach',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @param requestBody
     * @returns any
     * @throws ApiError
     */
    public static stripeControllerDetachCard(
        requestBody: DetachPmDTO,
    ): CancelablePromise<any> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/v1/stripe/de-attach',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @param paymentMethodId
     * @param requestBody
     * @returns any
     * @throws ApiError
     */
    public static stripeControllerUpdateCard(
        paymentMethodId: string,
        requestBody: UpdatePaymentMethodDTO,
    ): CancelablePromise<any> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/v1/stripe/update-method/{paymentMethodId}',
            path: {
                'paymentMethodId': paymentMethodId,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
}
