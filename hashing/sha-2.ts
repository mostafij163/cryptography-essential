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

  constructor(algorithm: string, encoding?: BinaryToTextEncoding) {
    super(encoding);
    this.algorithm = algorithm;
  }

  private generateHash(value: HashValue): Promise<string> {
    return new Promise((resolve, reject) => {
      const hash = createHash(this.algorithm);

      if (value instanceof ReadStream) {
        value.pipe(hash);

        hash.on("finish", () => {
          resolve(hash.digest(this.encoding));
        });

        hash.on("error", reject);
      } else {
        hash.update(value);
        resolve(hash.digest(this.encoding));
      }
    });
  }

  public async digest<T extends HashValue>(value: T): Promise<string> {
    return await this.generateHash(value);
  }

  public async compare(value: HashValue, hash: string): Promise<boolean> {
    const comparedHash = await this.generateHash(value);
    return comparedHash === hash;
  }
}
