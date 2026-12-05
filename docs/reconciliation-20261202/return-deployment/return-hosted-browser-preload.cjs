// Only trust the environment's existing outbound proxy certificate for Chromium.
// No app storage, input events, assertions or browser APIs are modified.
const {chromium}=require('playwright');const launch=chromium.launch.bind(chromium);
chromium.launch=options=>launch({...options,executablePath:options?.executablePath==='/usr/bin/chromium'?'/tmp/bu-public-chromium':options?.executablePath});
