
export enum PolicyStatus { Active, Triggered, Settled, Expired }

export interface Policy {
    id: number;
    policyholder: string;
    premium: string;
    payoutValue: string;
    triggerParameter: number;
    expiryTimestamp: number;
    status: PolicyStatus;
}
