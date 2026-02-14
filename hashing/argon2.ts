import argon2 from "argon2";
import { Algorithm } from "./algorithm.ts";
import { type BinaryToTextEncoding } from "crypto";

export class Argon2 extends Algorithm {
  private options?: argon2.Options;

  constructor(options?: argon2.Options, encoding?: BinaryToTextEncoding) {
    super(encoding);
    this.options = options ?? {};
  }

  public async digest(password: string): Promise<string> {
    return await argon2.hash(password, this.options);
  }

  public async compare(password: string, hash: string): Promise<boolean> {
    return await argon2.verify(hash, password, this.options);
  }
}
