export default function objectToArray<ReturnSchema = any>(object) {
  const array: ReturnSchema[] = []

  for (const [key, value] of Object.entries(object)) {
    const obj = {}
    obj[key] = value
    array.push(obj as any)
  }

  return array
}
