/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
export type TriggerConditionsDto = {
    isActive?: boolean;
    selectedOption?: TriggerConditionsDto.selectedOption;
    fixedDuration?: number;
    fixedDialogues?: number;
};
export namespace TriggerConditionsDto {
    export enum selectedOption {
        FIXED_DURATION = 'fixed-duration',
        FIXED_DIALOGUES = 'fixed-dialogues',
    }
}

