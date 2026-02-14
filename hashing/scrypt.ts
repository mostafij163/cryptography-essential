import crypto from "crypto";
import util from "util";
import { Algorithm } from "./algorithm.ts";

type HashOptions = {
  length: number;
  saltLength: number;
  encoding: crypto.BinaryToTextEncoding;
} & crypto.ScryptOptions;

const randomBytes = util.promisify(crypto.randomBytes);
const scrypt = util.promisify(crypto.scrypt) as (
  password: crypto.BinaryLike,
  salt: crypto.BinaryLike,
  keylen: number,
  options?: crypto.ScryptOptions,
) => Promise<Buffer>;

export class Scrypt extends Algorithm {
  private options: HashOptions = {
    r: 8,
    p: 4,
    length: 32,
    saltLength: 16,
    encoding: "base64",
  };

  constructor(options?: HashOptions) {
    super(options?.encoding);
    this.options = { ...this.options, ...options };
  }

  private async generateSalt(): Promise<Buffer> {
    return await randomBytes(this.options.saltLength);
  }

  private async generateHash(
    value: crypto.BinaryLike,
    salt: Buffer,
  ): Promise<Buffer> {
    const hash = await scrypt(value, salt, this.options.length, this.options);
    return Buffer.concat([salt, hash]);
  }

  public async digest(value: crypto.BinaryLike): Promise<string> {
    const salt = await this.generateSalt();
    const hash = await this.generateHash(value, salt);
    return hash.toString(this.encoding);
  }

  public async compare(
    value: crypto.BinaryLike,
    hash: string,
  ): Promise<boolean> {
    const hashBuffer = Buffer.from(hash, this.encoding);
    const salt = hashBuffer.subarray(0, this.options.saltLength);
    const comparedHash = await this.generateHash(value, salt);
    return crypto.timingSafeEqual(comparedHash, hashBuffer);
  }
}
