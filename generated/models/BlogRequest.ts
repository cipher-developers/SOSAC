/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { BlogBodyPictureComponent } from './BlogBodyPictureComponent';
import type { BlogBodyQuoteComponent } from './BlogBodyQuoteComponent';
import type { BlogBodyTextComponent } from './BlogBodyTextComponent';
export type BlogRequest = {
    data: {
        Title: string;
        Description: string;
        Slug: string;
        CoverImage: (number | string);
        Body: Array<(BlogBodyPictureComponent | BlogBodyTextComponent | BlogBodyQuoteComponent)>;
        WrittenAt?: string;
        Author: string;
        AuthorImage?: (number | string);
        test?: any;
        anothe?: string;
        locale?: string;
        localizations?: Array<(number | string)>;
    };
};

