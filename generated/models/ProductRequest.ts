/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
export type ProductRequest = {
    data: {
        Title: string;
        Description: string;
        Price: number;
        Rating?: number;
        VolumeOptions?: ProductRequest.VolumeOptions;
        ProductDetails?: string;
        customer_reviews?: Array<(number | string)>;
        locale?: string;
        localizations?: Array<(number | string)>;
    };
};
export namespace ProductRequest {
    export enum VolumeOptions {
        TEN_ML = 'Ten ml',
        THIRTY_ML = 'Thirty ml',
        BULK = 'Bulk',
    }
}

