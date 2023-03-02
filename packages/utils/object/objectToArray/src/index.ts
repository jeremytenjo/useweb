export default function objectToArray<ReturnSchema = any>(props: {
  object: any
  noKey?: boolean
}) {
  const array: ReturnSchema[] = []

  for (const [key, value] of Object.entries(props.object)) {
    let obj: any = {}

    if (!props.noKey) {
      obj[key] = value
    } else {
      obj = value
    }

    array.push(obj as any)
  }

  return array
}
