export type AnimatedNumberCounterProps = {
    number: number;
    label?: string;
    animationDelay?: number;
    duration?: number;
    formatNumber?: boolean;
    sx?: any;
    loading?: boolean;
};
export default function AnimatedNumberCounter(props: AnimatedNumberCounterProps): JSX.Element;
