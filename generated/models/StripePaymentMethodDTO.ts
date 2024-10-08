/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { BillingDetails } from './BillingDetails';
import type { Card } from './Card';
export type StripePaymentMethodDTO = {
    id: string;
    object: string;
    allow_redisplay: string;
    billing_details: BillingDetails;
    card: Card;
    created: number;
    customer: Record<string, any>;
    livemode: boolean;
    radar_options: Record<string, any>;
    type: string;
};

