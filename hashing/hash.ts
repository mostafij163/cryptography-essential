import fs from "fs";
import { SHA2 } from "./sha-2.ts";
import { ComparePassword } from "../utils.ts";

/*compare a hashed passwords with sha2*/
const sha2 = new SHA2("sha256");
// const compareSha2 = new ComparePassword(sha2);
// await compareSha2.askPassword();
// await compareSha2.compare();

/*check file integrity by comparing hash*/
const packageStream = fs.createReadStream("package.json", {
  encoding: "utf-8",
});
// console.log("package.json hash: ", await sha2.digest(packageStream));

/* hashing passwords with dynamic salt using argon2 for rainbow table protection*/
import { argon2id } from "argon2";
import { Argon2 } from "./argon2.ts";

const options = {
  secret: Buffer.from("hello"),
  type: argon2id, // default and should be used for most of the cases.
};
const argon2 = new Argon2(options);
// const compareArgon2 = new ComparePassword(argon2);
// await compareArgon2.askPassword();
// await compareArgon2.compare();

/**
 * hashing passwords with dynamic salt using scrypt for rainbow table protection
 */
import { Scrypt } from "./scrypt.ts";

const scrypt = new Scrypt();

// const compareScrypt = new ComparePassword(scrypt);
// await compareScrypt.askPassword();
// await compareScrypt.compare();
