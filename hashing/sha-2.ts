import { ReadStream } from "fs";
import { Algorithm } from "./algorithm.ts";
import {
  createHash,
  type BinaryLike,
  type HashOptions,
  type BinaryToTextEncoding,
} from "crypto";

/**
 * generate 256-bit hash
 * @param stream: ReadStream
 * @param encoding: BinaryToTextEncoding
 * @returns 256-bit hash digest
 */
type HashValue = BinaryLike | ReadStream;

export class SHA2 extends Algorithm {
  private algorithm: string;
  private options?: HashOptions;

  constructor(
    algorithm: string,
    options?: HashOptions,
    encoding?: BinaryToTextEncoding,
  ) {
    super();
    this.algorithm = algorithm;
    this.options = options;
    this._digestEncoding = encoding ?? "base64";
  }

  private generateHash(value: HashValue): Promise<string> {
    return new Promise((resolve, reject) => {
      const hash = createHash(this.algorithm, this.options);

      if (value instanceof ReadStream) {
        value.pipe(hash);

        hash.on("finish", () => {
          resolve(hash.digest(this._digestEncoding));
        });

        hash.on("error", reject);
      } else {
        hash.update(value);
        resolve(hash.digest(this._digestEncoding));
      }
    });
  }

  public async digest<T extends HashValue>(value: T): Promise<string> {
    this._hash = await this.generateHash(value);
    return this._hash;
  }

  public async compare(value: HashValue): Promise<boolean> {
    const hash = await this.generateHash(value);
    return this._hash === hash;
  }
}
