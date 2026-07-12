import { getPrayerTimes } from "./index.js";
import fs from "fs";

// Load tools.json
const tools = JSON.parse(fs.readFileSync("./tools.json"));

export default {
  tools,
  functions: {
    getPrayerTimes
  }
};
