import React from 'react';
import type { InfiniteListFetcherProps as UseInfiniteListFetcherProps, UseInfiniteListProps } from '@useweb/use-infinite-list';
import type { EmptyMessageProps } from '@useweb/ui/EmptyMessage';
import type { ButtonProps } from '@useweb/ui/Button';
export type InfiniteListFetcherProps = {
    totalSize: UseInfiniteListFetcherProps<any, any>['totalSize'];
    latestCursor: UseInfiniteListFetcherProps<any, any>['latestCursor'];
};
export type InfiniteListFetcherReturn<DataSchema> = {
    data: DataSchema[];
    nextCursor: UseInfiniteListFetcherProps<any, any>['latestCursor'];
    totalSize: UseInfiniteListFetcherProps<any, any>['totalSize'];
};
export type InfiniteListProps<DataSchema> = {
    dataId: string | undefined;
    fetcher: (props: InfiniteListFetcherProps) => Promise<InfiniteListFetcherReturn<DataSchema>>;
    itemComponent: (props: {
        data: DataSchema;
        index: number;
    }) => any;
    sx?: ButtonProps['sx'];
    listSx?: ButtonProps['sx'];
    loading: boolean;
    loadingComponent: React.ReactNode;
    loadingItemsLength?: number;
    loadingButtonProps?: Partial<ButtonProps>;
    onGetError: (props: {
        error: any;
    }) => any;
    emptyMessageProps: EmptyMessageProps;
    useInfiniteListProps?: Partial<UseInfiniteListProps<DataSchema>>;
    hasDataSx?: ButtonProps['sx'];
};
export default function InfiniteList<DataSchema extends {
    id: string | number;
}>(defaultProps: InfiniteListProps<DataSchema>): JSX.Element;
