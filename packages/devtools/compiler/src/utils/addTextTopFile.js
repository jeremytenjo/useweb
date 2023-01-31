const { readFileSync, writeFileSync } = require('fs')

module.exports = async function addTextTopFile({ filePath = '', string = '' }) {
  const logRows = readFileSync(filePath).toString().split('\n')

  logRows.unshift(string)
  writeFileSync(filePath, logRows.join('\n'))
}
