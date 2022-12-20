export default function getIsNode() {
  const isNode = typeof window === 'undefined'

  return isNode
}
