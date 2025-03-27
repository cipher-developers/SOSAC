/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { ChangePasswordDTO } from '../models/ChangePasswordDTO';
import type { CreateOTPDTO } from '../models/CreateOTPDTO';
import type { ForgetPasswordDTO } from '../models/ForgetPasswordDTO';
import type { GeneralResponse } from '../models/GeneralResponse';
import type { LoginDTO } from '../models/LoginDTO';
import type { LoginSuccessResponse } from '../models/LoginSuccessResponse';
import type { ResendOtpDTO } from '../models/ResendOtpDTO';
import type { ResetPasswordDTO } from '../models/ResetPasswordDTO';
import type { SignupDTO } from '../models/SignupDTO';
import type { SignupReturnType } from '../models/SignupReturnType';
import type { SuccessResponse } from '../models/SuccessResponse';
import type { TFAResponse } from '../models/TFAResponse';
import type { TFAResponseType } from '../models/TFAResponseType';
import type { VerifyOTPDTO } from '../models/VerifyOTPDTO';
import type { VerifyPasswordDTO } from '../models/VerifyPasswordDTO';
import type { VerifyTokenReturn } from '../models/VerifyTokenReturn';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class AuthenticationService {
    /**
     * @param requestBody
     * @returns LoginSuccessResponse User logged in successfully
     * @returns TFAResponse 2FA required
     * @throws ApiError
     */
    public static authControllerLogin(
        requestBody: LoginDTO,
    ): CancelablePromise<LoginSuccessResponse | TFAResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/v1/auth/login',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @param requestBody
     * @returns VerifyTokenReturn Token Create SuccessFully
     * @returns TFAResponseType
     * @throws ApiError
     */
    public static authControllerCreate(
        requestBody: CreateOTPDTO,
    ): CancelablePromise<VerifyTokenReturn | TFAResponseType> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/v1/auth/create-two-factor-auth',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @param requestBody
     * @returns VerifyTokenReturn Token Verify SuccessFully
     * @throws ApiError
     */
    public static authControllerVerifyOtp(
        requestBody: VerifyOTPDTO,
    ): CancelablePromise<VerifyTokenReturn> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/v1/auth/verify-two-factor-auth',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @param requestBody
     * @returns SignupReturnType User successfully logged in
     * @throws ApiError
     */
    public static authControllerSignup(
        requestBody: SignupDTO,
    ): CancelablePromise<SignupReturnType> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/v1/auth/signup',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @param encodedString
     * @returns SuccessResponse User successfully logged in
     * @throws ApiError
     */
    public static authControllerUserVerified(
        encodedString: string,
    ): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/v1/auth/user-verified/{encodedString}',
            path: {
                'encodedString': encodedString,
            },
        });
    }
    /**
     * @returns SuccessResponse User successfully logged out
     * @throws ApiError
     */
    public static authControllerLogoutSession(): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/auth/logout',
        });
    }
    /**
     * @param requestBody
     * @returns SuccessResponse Password Changed Successfully
     * @throws ApiError
     */
    public static authControllerPasswordUpdate(
        requestBody: ChangePasswordDTO,
    ): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/v1/auth/update-password',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @param type
     * @param requestBody
     * @returns GeneralResponse Password Reset Successfully
     * @throws ApiError
     */
    public static authControllerForgetPassword(
        type: string,
        requestBody: ForgetPasswordDTO,
    ): CancelablePromise<GeneralResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/v1/auth/forget-password',
            query: {
                'type': type,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @param encodedString
     * @returns SuccessResponse Validation Passed Successfully
     * @throws ApiError
     */
    public static authControllerVerifyLink(
        encodedString: string,
    ): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/auth/verify-link/{encodedString}',
            path: {
                'encodedString': encodedString,
            },
        });
    }
    /**
     * @param requestBody
     * @returns SuccessResponse Password has been reset successfully
     * @throws ApiError
     */
    public static authControllerResetPassword(
        requestBody: ResetPasswordDTO,
    ): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/v1/auth/reset-password',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @param type
     * @param requestBody
     * @returns any
     * @throws ApiError
     */
    public static authControllerResendOtp(
        type: string,
        requestBody: ResendOtpDTO,
    ): CancelablePromise<any> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/v1/auth/resend-otp',
            query: {
                'type': type,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @param requestBody
     * @returns SuccessResponse OTP has been verified successfully
     * @throws ApiError
     */
    public static authControllerVerifyPasswordResetOtp(
        requestBody: VerifyPasswordDTO,
    ): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/v1/auth/verify-otp',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
}
