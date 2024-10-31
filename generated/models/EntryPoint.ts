/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { EntryIcon } from './EntryIcon';
export type EntryPoint = {
    entryIcon: EntryIcon;
    position: EntryPoint.position;
    buttonSize: EntryPoint.buttonSize;
    marginLeft: number;
    marginBottom: number;
    animation: EntryPoint.animation;
};
export namespace EntryPoint {
    export enum position {
        LEFT = 'left',
        RIGHT = 'right',
    }
    export enum buttonSize {
        '_48' = 48,
        '_60' = 60,
        '_72' = 72,
    }
    export enum animation {
        STATIC_ANIMATION = 'static-animation',
        BREATHING_LIGHT = 'breathing-light',
        ZOOM = 'zoom',
        FLASH = 'flash',
    }
}

