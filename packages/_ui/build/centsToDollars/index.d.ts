export type ConvertCentsToDollarsProps = {
    cents: number;
    debug?: boolean;
    toFixed?: number;
};
export default function centsToDollars(props: ConvertCentsToDollarsProps): {
    dollars: number;
    human: string;
};
export type ConvertCentsToDollarsReturn = ReturnType<typeof centsToDollars>;
