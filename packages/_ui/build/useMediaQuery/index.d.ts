export type UseMediaQueryProps = {
    type?: 'up' | 'down' | 'only' | 'not' | 'between';
    size: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
};
/**
 * @example
 * const isDesktop = useMediaQuery({ size: 'lg' })
 */
export default function useMediaQuery({ type, size }: UseMediaQueryProps): {
    matches: boolean;
    breakpoints: import("@mui/system/createTheme/createBreakpoints").Breakpoints;
};
