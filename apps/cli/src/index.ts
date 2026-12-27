#!/usr/bin/env node
import { SdkClient } from "@ccplus/sdk";

const args = process.argv.slice(2);

if (args.includes("--version") || args.includes("-v")) {
  console.log("ccplus 0.1.0");
} else if (args[0] === "status") {
  const client = new SdkClient("http://127.0.0.1:3000");

  try {
    const result = await client.health();
    console.log(`Daemon: ${result.status}`);
  } catch {
    console.error("无法连接 Daemon");
    process.exitCode = 1;
  }
} else {
  console.log("用法: ccplus --version | status");
}
