/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
export type TriggerConditions = {
    isActive: boolean;
    selectedOption: TriggerConditions.selectedOption;
    fixedDuration: number;
    fixedDialogues: number;
};
export namespace TriggerConditions {
    export enum selectedOption {
        FIXED_DURATION = 'fixed-duration',
        FIXED_DIALOGUES = 'fixed-dialogues',
    }
}

