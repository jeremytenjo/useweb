export type ConvertDollarsToCentsProps = {
    dollars: number;
    debug?: boolean;
};
export default function dollarsToCents(props: ConvertDollarsToCentsProps): {
    cents: number;
};
export type ConvertDollarsToCentsReturn = ReturnType<typeof dollarsToCents>;
