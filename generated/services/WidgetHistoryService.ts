/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { RecentAvatarReturnType } from '../models/RecentAvatarReturnType';
import type { WidgetHistoryReturnType } from '../models/WidgetHistoryReturnType';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class WidgetHistoryService {
    /**
     * @returns WidgetHistoryReturnType Chatbot personification updated successfully
     * @throws ApiError
     */
    public static widgetHistoryControllerGetRecords(): CancelablePromise<WidgetHistoryReturnType> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/widget-history',
        });
    }
    /**
     * @returns RecentAvatarReturnType Chatbot personification updated successfully
     * @throws ApiError
     */
    public static widgetHistoryControllerGetRecentAvatars(): CancelablePromise<RecentAvatarReturnType> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/widget-history/recent-avatars',
        });
    }
}
