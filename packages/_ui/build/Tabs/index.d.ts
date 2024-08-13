/// <reference types="react" />
export type TabsProps = {
    tabs: {
        id: string;
        label: string;
    }[];
};
/**
 * @example
 * <Tabs tabs={[
    { id: 'world', label: 'World' },
    { id: 'ny', label: 'N.Y.' },]}
 */
export default function Tabs(props: TabsProps): JSX.Element;
