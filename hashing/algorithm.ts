import { type BinaryToTextEncoding } from "crypto";

export abstract class Algorithm {
  protected encoding: BinaryToTextEncoding;

  constructor(encoding?: BinaryToTextEncoding) {
    this.encoding = encoding ?? "base64";
  }

  public abstract digest(value: string): Promise<string>;
  public abstract compare(value: string, hash: string): Promise<boolean>;
}
