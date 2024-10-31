/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { AgentHandover } from './AgentHandover';
import type { CollectLeads } from './CollectLeads';
import type { Greeting } from './Greeting';
export type Behaviour = {
    greeting: Greeting;
    collectLeads: CollectLeads;
    quickQuestions: Array<string>;
    chatbotPersonification: Behaviour.chatbotPersonification;
    agentHandover: AgentHandover;
};
export namespace Behaviour {
    export enum chatbotPersonification {
        PROFESSIONAL = 'professional',
        HUMOROUS = 'humorous',
        FRIENDLY = 'friendly',
        ENTHUSIASTIC = 'enthusiastic',
    }
}

