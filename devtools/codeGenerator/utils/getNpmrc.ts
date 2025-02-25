export default function getNpmrc() {
  return {
    path: () => {
      return '.npmrc'
    },
    template: () => {
      return `legacy-peer-deps = true
      engine-strict = true
      save-exact = true`
    },
  }
}
