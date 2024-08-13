import type { BoxProps } from '@useweb/ui/Box';
import type { EmptyMessageProps } from '@useweb/ui/EmptyMessage';
import type { UseDataReturn } from '@useweb/use-data';
import React from 'react';
export type UseDataListProps<DataSchema> = {
    asyncFunctionVariable: UseDataReturn<DataSchema, any, any>;
    itemComponent: (props: {
        data: DataSchema;
    }) => any;
    loading: boolean;
    loadingComponent: React.ReactNode;
    emptyMessageProps: EmptyMessageProps;
    sx?: BoxProps['sx'];
    listSx?: BoxProps['sx'];
    loadingItemsLength?: number;
    onGetError: (props: {
        error: any;
    }) => any;
};
export default function UseDataList<DataSchema>(props: UseDataListProps<DataSchema>): JSX.Element;
