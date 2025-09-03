import React from 'react';
import type { EmptyMessageProps } from '@useweb/ui/EmptyMessage';
import type { ButtonProps } from '@useweb/ui/Button';
export type InfiniteListBaseProps<DataSchema> = {
    data: DataSchema[];
    error: any;
    loading: boolean;
    itemComponent: (props: {
        data: DataSchema;
        index: number;
    }) => any;
    loadingComponent: React.ReactNode;
    emptyMessageProps: EmptyMessageProps;
    dataIsEmpty: boolean;
    loadingMore?: boolean;
    hasMoreData?: boolean;
    sx?: ButtonProps['sx'];
    listSx?: ButtonProps['sx'];
    loadingItemsLength?: number;
    loadingButtonProps?: Partial<ButtonProps>;
    hasDataSx?: ButtonProps['sx'];
    onLoadMore?: () => void;
};
export default function InfiniteListBase<DataSchema extends {
    id: string | number;
}>(defaultProps: InfiniteListBaseProps<DataSchema>): JSX.Element;
