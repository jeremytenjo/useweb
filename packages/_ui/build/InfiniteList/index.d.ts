import React from 'react';
import type { InfiniteListFetcherProps as UseInfiniteListFetcherProps, UseInfiniteListProps } from '@useweb/use-infinite-list';
import type { EmptyMessageProps } from '@useweb/ui/EmptyMessage';
import type { ButtonProps } from '@useweb/ui/Button';
export type InfiniteListFetcherProps<FetcherPayloadProps = any, CursorProps = any> = {
    totalSize: UseInfiniteListFetcherProps<FetcherPayloadProps, CursorProps>['totalSize'];
    latestCursor: UseInfiniteListFetcherProps<FetcherPayloadProps, CursorProps>['latestCursor'];
    payload?: UseInfiniteListFetcherProps<FetcherPayloadProps, CursorProps>['fetcherPayload'];
};
export type InfiniteListFetcherReturn<DataSchema> = {
    data: DataSchema[];
    nextCursor: UseInfiniteListFetcherProps<any, any>['latestCursor'];
    totalSize: UseInfiniteListFetcherProps<any, any>['totalSize'];
};
export type InfiniteListProps<DataSchema, FetcherPayloadProps = any, CursorProps = any> = {
    dataId: string | undefined;
    fetcher: (props: InfiniteListFetcherProps<FetcherPayloadProps, CursorProps>) => Promise<InfiniteListFetcherReturn<DataSchema>>;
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
    modifyData?: (props: {
        data: DataSchema[];
    }) => {
        data: DataSchema[];
    };
};
export default function InfiniteList<DataSchema extends {
    id: string | number;
}, FetcherPayloadProps = any, CursorProps = any>(defaultProps: InfiniteListProps<DataSchema, FetcherPayloadProps, CursorProps>): JSX.Element;
