export default function formatKey(id: string) {
  if (id.startsWith('_')) {
    return id
  }

  return `_${id}`
}
