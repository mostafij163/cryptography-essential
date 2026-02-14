import { type BinaryToTextEncoding } from "crypto";

export abstract class Algorithm {
  protected _hash: string = "";
  protected _digestEncoding: BinaryToTextEncoding = "base64";
  public abstract digest(_value: string): Promise<string>;
  public abstract digest(_value: string): Promise<string>;
  public abstract compare(_value: string): Promise<boolean>;
}
