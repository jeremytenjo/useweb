export type ThrowErrorProps<MetadataSchema = object> = {
    message: string;
    publicErrorMessage?: string;
    metadata?: MetadataSchema;
};
export default function throwError<MetadataSchema>(props: ThrowErrorProps<MetadataSchema>): never;
