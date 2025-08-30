// const os = require("os");
import os from "os";
import { fileURLToPath } from "url";
import {dirname , join } from "node:path";
import {readFile} from "node:fs";


const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

console.log(__filename);
console.log(__dirname);

readFile(join(__dirname,"text.txt"),(err,data) => {
    if (err){
        console.log("Error Found");
    }
    console.log(data.toString());
})

