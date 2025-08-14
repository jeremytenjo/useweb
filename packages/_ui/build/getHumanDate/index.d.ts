import type { DateProps } from '@useweb/date';
export type GetHumanDateProps = {
    date: undefined | string | Date | DateProps | number;
    showTime?: boolean;
};
export default function getHumanDate(props: GetHumanDateProps): {
    human: string;
};
export type GetHumanDateReturn = ReturnType<typeof getHumanDate>;
