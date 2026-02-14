import fs from "fs";

const packageStream = fs.createReadStream("package.json", {
  encoding: "utf-8",
});

const sha2 = new SHA2("sha256");
// const compareSha2 = new ComparePassword(sha2);
// await compareSha2.askPassword();
// await compareSha2.compare();

console.log("package.json hash: ", await sha2.digest(packageStream));

/* hashing low entropy objects like passwords with with dynamic salt using argon2 for rainbow table protection*/
import { argon2id } from "argon2";
import { Argon2 } from "./argon2.ts";
import { ComparePassword } from "../utils.ts";
import { SHA2 } from "./sha-2.ts";

const options = {
  secret: Buffer.from("hello"),
  type: argon2id, // default and should be used for most of the cases.
};
const argon2 = new Argon2(options);
// const compareArgon2 = new ComparePassword(argon2);
// await compareArgon2.askPassword();
// await compareArgon2.compare();
