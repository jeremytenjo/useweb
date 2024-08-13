/// <reference types="react" />
import { type BoxProps } from '@mui/material/Box';
type ListItemProps<DataItemType, ListItemPropsTypes = any> = (props: {
    itemData: DataItemType;
    index: number;
    listItemProps: ListItemPropsTypes;
}) => any;
export type ListProps<DataItemType, ListItemPropsTypes = any> = {
    data: (DataItemType | undefined)[];
    ListItemComponent: ListItemProps<DataItemType, ListItemPropsTypes>;
    listItemKeyName?: keyof DataItemType;
    listItemProps?: any;
    sx?: BoxProps['sx'];
    onItemClick?: (data: {
        data: any;
    }) => any;
    AdjacentItem?: ListItemProps<DataItemType, ListItemPropsTypes>;
    EmptyDataComponent?: any;
    horizontalFullWidth?: boolean;
    leftSpace?: string | string[];
    'data-id'?: string;
};
export default function List<DataItemType, ListItemPropsTypes = any>({ data, ListItemComponent, listItemProps, sx, onItemClick, AdjacentItem, EmptyDataComponent, horizontalFullWidth, leftSpace, listItemKeyName, ...rest }: ListProps<DataItemType, ListItemPropsTypes>): JSX.Element;
export {};
