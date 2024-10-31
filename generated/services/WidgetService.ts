/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { AgentHandoverDto } from '../models/AgentHandoverDto';
import type { AgentHandoverResponse } from '../models/AgentHandoverResponse';
import type { ChatbotPersonificationDto } from '../models/ChatbotPersonificationDto';
import type { ChatbotPersonificationResponse } from '../models/ChatbotPersonificationResponse';
import type { ChatWindowDto } from '../models/ChatWindowDto';
import type { ChatWindowResponse } from '../models/ChatWindowResponse';
import type { CollectLeadsDto } from '../models/CollectLeadsDto';
import type { CollectLeadsResponse } from '../models/CollectLeadsResponse';
import type { EntryPointDTO } from '../models/EntryPointDTO';
import type { EntryPointResponse } from '../models/EntryPointResponse';
import type { GeneralResponse } from '../models/GeneralResponse';
import type { GreetingDto } from '../models/GreetingDto';
import type { GreetingResponse } from '../models/GreetingResponse';
import type { LanguageResponse } from '../models/LanguageResponse';
import type { QuickQuestionsDto } from '../models/QuickQuestionsDto';
import type { UpdateLanguageDto } from '../models/UpdateLanguageDto';
import type { WidgetResponse } from '../models/WidgetResponse';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class WidgetService {
    /**
     * @returns WidgetResponse Widget retrieved successfully
     * @throws ApiError
     */
    public static widgetControllerGetWidget(): CancelablePromise<WidgetResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/widget',
        });
    }
    /**
     * @param requestBody
     * @returns ChatWindowResponse Chat window updated successfully
     * @throws ApiError
     */
    public static widgetControllerUpdateChatWindow(
        requestBody: ChatWindowDto,
    ): CancelablePromise<ChatWindowResponse> {
        return __request(OpenAPI, {
            method: 'PATCH',
            url: '/widget/chat-window',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @param requestBody
     * @returns EntryPointResponse Entry point updated successfully
     * @throws ApiError
     */
    public static widgetControllerUpdateEntryPoint(
        requestBody: EntryPointDTO,
    ): CancelablePromise<EntryPointResponse> {
        return __request(OpenAPI, {
            method: 'PATCH',
            url: '/widget/entry-point',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @param requestBody
     * @returns GreetingResponse Greeting updated successfully
     * @throws ApiError
     */
    public static widgetControllerUpdateGreeting(
        requestBody: GreetingDto,
    ): CancelablePromise<GreetingResponse> {
        return __request(OpenAPI, {
            method: 'PATCH',
            url: '/widget/greeting',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @param requestBody
     * @returns CollectLeadsResponse Leads Updated Successfully
     * @throws ApiError
     */
    public static widgetControllerUpdateCollectLeads(
        requestBody: CollectLeadsDto,
    ): CancelablePromise<CollectLeadsResponse> {
        return __request(OpenAPI, {
            method: 'PATCH',
            url: '/widget/collect-leads',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @param requestBody
     * @returns GeneralResponse Quick questions updated successfully
     * @throws ApiError
     */
    public static widgetControllerUpdateQuickQuestions(
        requestBody: QuickQuestionsDto,
    ): CancelablePromise<GeneralResponse> {
        return __request(OpenAPI, {
            method: 'PATCH',
            url: '/widget/quick-questions',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @param requestBody
     * @returns ChatbotPersonificationResponse Chatbot personification updated successfully
     * @throws ApiError
     */
    public static widgetControllerUpdateChatbotPersonification(
        requestBody: ChatbotPersonificationDto,
    ): CancelablePromise<ChatbotPersonificationResponse> {
        return __request(OpenAPI, {
            method: 'PATCH',
            url: '/widget/chatbot-personification',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @param requestBody
     * @returns AgentHandoverResponse Agent handover updated successfully
     * @throws ApiError
     */
    public static widgetControllerUpdateAgentHandover(
        requestBody: AgentHandoverDto,
    ): CancelablePromise<AgentHandoverResponse> {
        return __request(OpenAPI, {
            method: 'PATCH',
            url: '/widget/agent-handover',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @param requestBody
     * @returns LanguageResponse Language updated successfully
     * @throws ApiError
     */
    public static widgetControllerUpdateLanguage(
        requestBody: UpdateLanguageDto,
    ): CancelablePromise<LanguageResponse> {
        return __request(OpenAPI, {
            method: 'PATCH',
            url: '/widget/language',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @returns GeneralResponse Credits updated successfully
     * @throws ApiError
     */
    public static widgetControllerUpdateCredits(): CancelablePromise<GeneralResponse> {
        return __request(OpenAPI, {
            method: 'PATCH',
            url: '/widget/credits',
        });
    }
}
