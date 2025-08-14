import assert from '@useweb/assert'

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
export default function manageNewFormData<DataSchema extends object>() {
  const create = (props: DataSchema) => {
    const formData = new FormData()

    for (const [name, value] of Object.entries(props)) {
      // file
      if (value instanceof File) {
        formData.append(name, value)
      }
      // string or number
      else if (typeof value === 'string' || typeof value === 'number') {
        formData.append(name, String(value))
      }
    }

    return { formData }
  }

  const get = (p: { formData: FormData }) => {
    assert({
      props: p,
      requiredProps: ['formData'],
    })

    if (!Boolean(p.formData instanceof FormData)) {
      throw new Error('Expected formData to be an instance of FormData')
    }

    // Return all form data as an object
    const formDataObject: Partial<Record<keyof DataSchema, string | File>> = {}
    p.formData.forEach((value, key) => {
      formDataObject[key as keyof DataSchema] = value
    })

    return formDataObject as DataSchema
  }

  return { create, get }
}

export type ManageNewFormDataReturn = ReturnType<typeof manageNewFormData>
