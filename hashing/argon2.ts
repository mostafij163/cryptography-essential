import argon2 from "argon2";
import { Algorithm } from "./algorithm.ts";
import { type BinaryToTextEncoding } from "crypto";

/**
 * hash password with argon2
 * @param {argon2.Options} options - Argon2 configuration options
 * @returns {Argon2} - Argon2 instance
 */

export class Argon2 extends Algorithm {
  private _options?: argon2.Options;

  constructor(options?: argon2.Options, digestEncoding?: BinaryToTextEncoding) {
    super();
    this._options = options ?? {};
    this._digestEncoding = digestEncoding ?? "base64";
  }

  public async digest(password: string): Promise<string> {
    this._hash = await argon2.hash(password, this._options);
    return this._hash;
  }

  public async compare(password: string): Promise<boolean> {
    return await argon2.verify(this._hash, password, this._options);
  }
}
