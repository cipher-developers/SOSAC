/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { ChangePasswordDTO } from '../models/ChangePasswordDTO';
import type { ForgetPasswordDTO } from '../models/ForgetPasswordDTO';
import type { GeneralResponse } from '../models/GeneralResponse';
import type { GetLoginResponse } from '../models/GetLoginResponse';
import type { LoginDTO } from '../models/LoginDTO';
import type { ResendOtpDTO } from '../models/ResendOtpDTO';
import type { ResetPasswordDTO } from '../models/ResetPasswordDTO';
import type { SignupDTO } from '../models/SignupDTO';
import type { SuccessResponse } from '../models/SuccessResponse';
import type { UpdateUserDTO } from '../models/UpdateUserDTO';
import type { VerifyOTPDTO } from '../models/VerifyOTPDTO';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class AuthenticationService {
    /**
     * @param requestBody
     * @returns GetLoginResponse User successfully logged in
     * @throws ApiError
     */
    public static authControllerLogin(
        requestBody: LoginDTO,
    ): CancelablePromise<GetLoginResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/v1/auth/login',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @param requestBody
     * @returns GeneralResponse User successfully logged in
     * @returns any
     * @throws ApiError
     */
    public static authControllerSignup(
        requestBody: SignupDTO,
    ): CancelablePromise<GeneralResponse | any> {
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
     * @param id
     * @param requestBody
     * @returns GeneralResponse User Profile Complete Successfully
     * @throws ApiError
     */
    public static authControllerUserUpdate(
        id: string,
        requestBody: UpdateUserDTO,
    ): CancelablePromise<GeneralResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/v1/auth/update-user-profile/{id}',
            path: {
                'id': id,
            },
            body: requestBody,
            mediaType: 'application/json',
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
        requestBody: VerifyOTPDTO,
    ): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/v1/auth/verify-otp',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
}
