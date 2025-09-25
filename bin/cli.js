#!/usr/bin/env node

const args = process.argv.slice(2);

if (args.length === 0) {
  console.log("AI SDK Toolkit");
  console.log("Usage:");
  console.log("  ai-sdk-toolkit init");
  console.log("  toolkit add <tool>");
  process.exit(0);
}

const cmd = args[0];

switch (cmd) {
  case "init":
    require("../commands/init.js")();
    break;
  case "add":
    require("../commands/add.js")(args[1]);
    break;
  default:
    console.log(`Unknown command: ${cmd}`);
    process.exit(1);
}
