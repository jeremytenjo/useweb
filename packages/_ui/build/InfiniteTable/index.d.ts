/// <reference types="react" />
import { BoxProps } from '@useweb/ui/Box';
import type { InfiniteListFetcherProps, UseInfiniteListProps } from '@useweb/use-infinite-list';
import useInfiniteList from '@useweb/use-infinite-list';
import { type TableRowProps } from '@useweb/ui/TableRow';
import type { EmptyMessageProps } from '@useweb/ui/EmptyMessage';
export type InfiniteTableFetcherProps<FetcherPayloadProps = any, CursorProps = any> = InfiniteListFetcherProps<FetcherPayloadProps, CursorProps>;
export type InfiniteTableFetcherReturn<DataSchema> = {
    data: DataSchema[];
    nextCursor: InfiniteListFetcherProps<any, any>['latestCursor'];
    totalSize: InfiniteListFetcherProps<any, any>['totalSize'];
};
export type InfiniteTableProps<DataSchema, FetcherPayloadProps = any, CursorProps = any> = {
    dataId: string | undefined;
    currentUserUid: string | undefined;
    fetcher: (props: InfiniteTableFetcherProps<FetcherPayloadProps, CursorProps>) => Promise<InfiniteTableFetcherReturn<DataSchema>>;
    gridTemplateColumns: string;
    headerProps: {
        columns: TableRowProps['columns'];
        sx?: TableRowProps['sx'];
    };
    emptyMessageProps: EmptyMessageProps;
    loading: boolean;
    list: (props: {
        dataListFn: ReturnType<typeof useInfiniteList<DataSchema>>;
    }) => any;
    onGetError: (props: {
        error: any;
    }) => any;
    useInfiniteListProps?: Partial<UseInfiniteListProps<DataSchema>>;
    skeletonRowsCount?: number;
    sx?: BoxProps['sx'];
};
export default function InfiniteTable<DataSchema, FetcherPayloadProps = any, CursorProps = any>(defaultProps: InfiniteTableProps<DataSchema, FetcherPayloadProps, CursorProps>): JSX.Element;
