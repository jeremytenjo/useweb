import type { LinkProps } from '@useweb/ui/Link';
export type FirebaseStorageFileLinkProps = {
    path: string;
    children: any;
    sx?: LinkProps['sx'];
    onResult?: (props: {
        result: {
            id: string;
            url: string;
        };
    }) => any;
    onError?: (props: {
        error: Error | string;
    }) => any;
};
export default function FirebaseStorageFileLink(props: FirebaseStorageFileLinkProps): any;
