/// <reference types="react" />
import type { InfiniteListFetcherProps, UseInfiniteListProps } from '@useweb/use-infinite-list';
import useInfiniteList from '@useweb/use-infinite-list';
import { type TableRowProps } from '@useweb/ui/TableRow';
import type { EmptyMessageProps } from '@useweb/ui/EmptyMessage';
export type InfiniteTableFetcherProps = {
    totalSize: InfiniteListFetcherProps<any, any>['totalSize'];
    latestCursor: InfiniteListFetcherProps<any, any>['latestCursor'];
};
export type InfiniteTableFetcherReturn<DataSchema> = {
    data: DataSchema[];
    nextCursor: InfiniteListFetcherProps<any, any>['latestCursor'];
    totalSize: InfiniteListFetcherProps<any, any>['totalSize'];
};
export type InfiniteTableProps<DataSchema> = {
    dataId: string | undefined;
    currentUserUid: string | undefined;
    fetcher: (props: InfiniteTableFetcherProps) => Promise<InfiniteTableFetcherReturn<DataSchema>>;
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
};
export default function InfiniteTable<DataSchema>(defaultProps: InfiniteTableProps<DataSchema>): JSX.Element;
