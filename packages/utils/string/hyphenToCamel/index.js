function hyphenToCamel(string) {
  return string.replace(/-([a-z])/g, (g) => {
    return g[1].toUpperCase()
  })
}

module.exports = hyphenToCamel
