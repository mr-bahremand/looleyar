/**
 * Startup file for cPanel "Setup Node.js App" (CloudLinux Node.js Selector / Passenger).
 *
 * Passenger starts this file and expects the app to listen on the port it
 * passes in PORT. Next's `next start` cannot be used as a startup file, so we
 * start the Next server programmatically here (see Next docs: custom server).
 *
 * CommonJS on purpose: package.json uses "type": "module", so a ".js" file
 * would be ESM, and the Passenger loader is not reliable with ESM entries.
 */
/* eslint-disable @typescript-eslint/no-require-imports -- CommonJS entry is required here */
"use strict";

const { createServer } = require("http");
const next = require("next");

const port = Number(process.env.PORT || 3000);
const hostname = process.env.HOSTNAME || undefined;

const app = next({ dev: false, dir: __dirname });
const handle = app.getRequestHandler();

app
  .prepare()
  .then(() => {
    createServer((req, res) => handle(req, res)).listen(port, hostname, () => {
      console.log(`> looleyar ready on port ${port}`);
    });
  })
  .catch((error) => {
    console.error("> looleyar failed to start:", error);
    process.exit(1);
  });
