import shell from '../../../../packages/node/shell/shell.js'
;(async function runOxfmt() {
  shell(`oxfmt --write '{**/*,*}.{js,jsx,json,ts,tsx,css}'`)
})()
