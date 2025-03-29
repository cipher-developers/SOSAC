/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { ChangePasswordDTO } from '../models/ChangePasswordDTO';
import type { ForgetPasswordDTO } from '../models/ForgetPasswordDTO';
import type { GoogleLoginDTO } from '../models/GoogleLoginDTO';
import type { LoginDTO } from '../models/LoginDTO';
import type { LoginThroughOTP } from '../models/LoginThroughOTP';
import type { LoginUser } from '../models/LoginUser';
import type { PostForgetPassword } from '../models/PostForgetPassword';
import type { ResendOtpDTO } from '../models/ResendOtpDTO';
import type { ResentOTPResonse } from '../models/ResentOTPResonse';
import type { ResetPasswordDTO } from '../models/ResetPasswordDTO';
import type { SignupDTO } from '../models/SignupDTO';
import type { SingUpResponse } from '../models/SingUpResponse';
import type { VerifyOTPDTO } from '../models/VerifyOTPDTO';
import type { VerifyPasswordDTO } from '../models/VerifyPasswordDTO';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class AuthenticationService {
    /**
     * @param requestBody
     * @returns LoginUser 2FA required
     * @throws ApiError
     */
    public static authControllerLogin(
        requestBody: LoginDTO,
    ): CancelablePromise<LoginUser> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/v1/auth/login',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @param requestBody
     * @returns LoginUser 2FA required
     * @throws ApiError
     */
    public static authControllerGoogleLogin(
        requestBody: GoogleLoginDTO,
    ): CancelablePromise<LoginUser> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/v1/auth/google-login',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @param requestBody
     * @returns LoginThroughOTP Token Verify SuccessFully
     * @throws ApiError
     */
    public static authControllerVerifyOtp(
        requestBody: VerifyOTPDTO,
    ): CancelablePromise<LoginThroughOTP> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/v1/auth/verify-two-factor-auth',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @param requestBody
     * @returns SingUpResponse User successfully created
     * @throws ApiError
     */
    public static authControllerSignup(
        requestBody: SignupDTO,
    ): CancelablePromise<SingUpResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/v1/auth/signup',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @deprecated
     * @param encodedString
     * @returns any User successfully logged in
     * @throws ApiError
     */
    public static authControllerUserVerified(
        encodedString: string,
    ): CancelablePromise<any> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/v1/auth/user-verified/{encodedString}',
            path: {
                'encodedString': encodedString,
            },
        });
    }
    /**
     * @returns any User successfully logged out
     * @throws ApiError
     */
    public static authControllerLogoutSession(): CancelablePromise<any> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/auth/logout',
        });
    }
    /**
     * @param requestBody
     * @returns any Password Changed Successfully
     * @throws ApiError
     */
    public static authControllerPasswordUpdate(
        requestBody: ChangePasswordDTO,
    ): CancelablePromise<any> {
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
     * @returns PostForgetPassword Password Reset Successfully
     * @throws ApiError
     */
    public static authControllerForgetPassword(
        type: string,
        requestBody: ForgetPasswordDTO,
    ): CancelablePromise<PostForgetPassword> {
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
     * @deprecated
     * @param encodedString
     * @returns any Validation Passed Successfully
     * @throws ApiError
     */
    public static authControllerVerifyLink(
        encodedString: string,
    ): CancelablePromise<any> {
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
     * @returns any Password has been reset successfully
     * @throws ApiError
     */
    public static authControllerResetPassword(
        requestBody: ResetPasswordDTO,
    ): CancelablePromise<any> {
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
     * @returns ResentOTPResonse Password has been reset successfully
     * @throws ApiError
     */
    public static authControllerResendOtp(
        type: string,
        requestBody: ResendOtpDTO,
    ): CancelablePromise<ResentOTPResonse> {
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
     * @deprecated
     * @param requestBody
     * @returns any OTP has been verified successfully
     * @throws ApiError
     */
    public static authControllerVerifyPasswordResetOtp(
        requestBody: VerifyPasswordDTO,
    ): CancelablePromise<any> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/v1/auth/verify-otp',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
}
