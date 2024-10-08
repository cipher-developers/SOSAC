/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { Checks } from './Checks';
import type { Networks } from './Networks';
import type { ThreeDSecureUsage } from './ThreeDSecureUsage';
export type Card = {
    brand: string;
    checks: Checks;
    country: string;
    display_brand: string;
    exp_month: number;
    exp_year: number;
    funding: string;
    generated_from: Record<string, any>;
    last4: string;
    networks: Networks;
    three_d_secure_usage: ThreeDSecureUsage;
    wallet: Record<string, any>;
};

