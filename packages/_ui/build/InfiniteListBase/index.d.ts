import React from 'react';
import type { EmptyMessageProps } from '@useweb/ui/EmptyMessage';
import type { ButtonProps } from '@useweb/ui/Button';
export type InfiniteListBaseProps<DataSchema> = {
    data: DataSchema[];
    error: any;
    loading: boolean;
    loadingMore: boolean;
    hasMoreData: boolean;
    dataIsEmpty: boolean;
    itemComponent: (props: {
        data: DataSchema;
        index: number;
    }) => any;
    sx?: ButtonProps['sx'];
    listSx?: ButtonProps['sx'];
    loadingComponent: React.ReactNode;
    loadingItemsLength?: number;
    loadingButtonProps?: Partial<ButtonProps>;
    emptyMessageProps: EmptyMessageProps;
    hasDataSx?: ButtonProps['sx'];
    onLoadMore: () => void;
};
export default function InfiniteListBase<DataSchema extends {
    id: string | number;
}>(defaultProps: InfiniteListBaseProps<DataSchema>): JSX.Element;
