module.exports = function getNpmrc() {
  return {
    path: () => '.npmrc',
    template: () => {
      return `legacy-peer-deps = true
      engine-strict = true
      save-exact = true`
    },
  }
}
