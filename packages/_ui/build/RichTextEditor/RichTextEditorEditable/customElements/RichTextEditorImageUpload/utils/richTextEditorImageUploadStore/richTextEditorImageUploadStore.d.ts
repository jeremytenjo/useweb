type RichTextEditorImageUploadStoreUploadedFilesStatusSchema = {
    id: string;
    file: File;
    blobUrl: string;
    storageRef: any;
    url: string;
};
type UpdateUploadedFilesStatusSchema = {
    id: string;
    storageRef: RichTextEditorImageUploadStoreUploadedFilesStatusSchema['storageRef'];
    url: RichTextEditorImageUploadStoreUploadedFilesStatusSchema['url'];
};
export type RichTextEditorImageUploadStoreProps = {
    uploadedFilesStatus: RichTextEditorImageUploadStoreUploadedFilesStatusSchema[];
    addUploadedFilesStatus: (props: {
        value: RichTextEditorImageUploadStoreUploadedFilesStatusSchema;
    }) => any;
    updateUploadedFilesStatus: (props: {
        value: UpdateUploadedFilesStatusSchema;
    }) => any;
};
export declare const richTextEditorImageUploadStore: import("zustand").UseBoundStore<import("zustand").StoreApi<RichTextEditorImageUploadStoreProps>>;
export declare const getRichTextEditorImageUploadStoreFileByBlobUrl: (props: {
    id: string;
}) => {
    file: RichTextEditorImageUploadStoreUploadedFilesStatusSchema;
};
export declare const getRichTextEditorImageUploadStoreFileByUrl: (props: {
    url: string;
}) => {
    file: RichTextEditorImageUploadStoreUploadedFilesStatusSchema;
};
export {};
