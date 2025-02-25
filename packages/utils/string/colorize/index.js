const chalk = require('chalk')

module.exports = (text, color = 'cyan') => {
  return chalk[color](text)
}
