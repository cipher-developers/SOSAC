/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { RecentNewsUpdateListResponse } from "../models/RecentNewsUpdateListResponse";
import type { RecentNewsUpdateRequest } from "../models/RecentNewsUpdateRequest";
import type { RecentNewsUpdateResponse } from "../models/RecentNewsUpdateResponse";
import type { CancelablePromise } from "../core/CancelablePromise";
import { OpenAPI } from "../core/OpenAPI";
import { request as __request } from "../core/request";
export class RecentNewsUpdateService {
  /**
   * @param sort Sort by attributes ascending (asc) or descending (desc)
   * @param paginationWithCount Return page/pageSize (default: true)
   * @param paginationPage Page number (default: 0)
   * @param paginationPageSize Page size (default: 25)
   * @param paginationStart Offset value (default: 0)
   * @param paginationLimit Number of entities to return (default: 25)
   * @param fields Fields to return (ex: title,author)
   * @param populate Relations to return
   * @param filters Filters to apply
   * @param locale Locale to apply
   * @returns RecentNewsUpdateListResponse OK
   * @throws ApiError
   */
  public static getRecentNews(
    sort?: string,
    paginationWithCount?: boolean,
    paginationPage?: number,
    paginationPageSize?: number,
    paginationStart?: number,
    paginationLimit?: number,
    fields?: string,
    populate?: string,
    filters?: Record<string, any>,
    locale?: string
  ): CancelablePromise<RecentNewsUpdateListResponse> {
    return __request(OpenAPI, {
      method: "GET",
      url: "/recent-news",
      query: {
        sort: sort,
        "pagination[withCount]": paginationWithCount,
        "pagination[page]": paginationPage,
        "pagination[pageSize]": paginationPageSize,
        "pagination[start]": paginationStart,
        "pagination[limit]": paginationLimit,
        fields: fields,
        populate: populate,
        filters: filters,
        locale: locale,
      },
      errors: {
        400: `Bad Request`,
        401: `Unauthorized`,
        403: `Forbidden`,
        404: `Not Found`,
        500: `Internal Server Error`,
      },
    });
  }
  /**
   * @param requestBody
   * @returns RecentNewsUpdateResponse OK
   * @throws ApiError
   */
  public static postRecentNews(
    requestBody: RecentNewsUpdateRequest
  ): CancelablePromise<RecentNewsUpdateResponse> {
    return __request(OpenAPI, {
      method: "POST",
      url: "/recent-news",
      body: requestBody,
      mediaType: "application/json",
      errors: {
        400: `Bad Request`,
        401: `Unauthorized`,
        403: `Forbidden`,
        404: `Not Found`,
        500: `Internal Server Error`,
      },
    });
  }
  /**
   * @param id
   * @returns RecentNewsUpdateResponse OK
   * @throws ApiError
   */
  public static getRecentNewsId(
    id: number
  ): CancelablePromise<RecentNewsUpdateResponse> {
    return __request(OpenAPI, {
      method: "GET",
      url: "/recent-news/{id}",
      path: {
        id: id,
      },
      errors: {
        400: `Bad Request`,
        401: `Unauthorized`,
        403: `Forbidden`,
        404: `Not Found`,
        500: `Internal Server Error`,
      },
    });
  }
  /**
   * @param id
   * @param requestBody
   * @returns RecentNewsUpdateResponse OK
   * @throws ApiError
   */
  public static putRecentNewsId(
    id: number,
    requestBody: RecentNewsUpdateRequest
  ): CancelablePromise<RecentNewsUpdateResponse> {
    return __request(OpenAPI, {
      method: "PUT",
      url: "/recent-news/{id}",
      path: {
        id: id,
      },
      body: requestBody,
      mediaType: "application/json",
      errors: {
        400: `Bad Request`,
        401: `Unauthorized`,
        403: `Forbidden`,
        404: `Not Found`,
        500: `Internal Server Error`,
      },
    });
  }
  /**
   * @param id
   * @returns number OK
   * @throws ApiError
   */
  public static deleteRecentNewsId(id: number): CancelablePromise<number> {
    return __request(OpenAPI, {
      method: "DELETE",
      url: "/recent-news/{id}",
      path: {
        id: id,
      },
      errors: {
        400: `Bad Request`,
        401: `Unauthorized`,
        403: `Forbidden`,
        404: `Not Found`,
        500: `Internal Server Error`,
      },
    });
  }
}
