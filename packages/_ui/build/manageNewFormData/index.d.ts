/**
 * Creates a utility for managing FormData creation and extraction with type safety.
 *
 * This function provides a type-safe way to convert objects to FormData and vice versa,
 * handling files, strings, and numbers appropriately for form submissions.
 *
 *  @remarks
 * - The `create` method converts an object to FormData, handling File, string, and number types
 * - The `get` method extracts data from FormData back into a typed object
 * - Only File, string, and number values are supported in the input object
 * - The `get` method includes runtime validation to ensure the input is a valid FormData instance
 */
export default function manageNewFormData<DataSchema extends object>(): {
    create: (props: DataSchema) => {
        formData: FormData;
    };
    get: (p: {
        formData: FormData;
    }) => DataSchema;
};
export type ManageNewFormDataReturn = ReturnType<typeof manageNewFormData>;
