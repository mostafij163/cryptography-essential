import readline from "readline";
import { Algorithm } from "./hashing/algorithm.ts";

export class ComparePassword {
  private algorithm: Algorithm;
  private rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
  });

  constructor(algorithm: Algorithm) {
    this.algorithm = algorithm;
  }

  private question(question: string) {
    return new Promise<string>((resolve) => {
      this.rl.question(question, (answer) => {
        resolve(answer);
      });
    });
  }

  public async askPassword() {
    const pass = await this.question("Enter a password: ");
    await this.algorithm.digest(pass);
    return this;
  }

  public async compare() {
    const pass = await this.question("Verify password: ");
    const isValid = await this.algorithm.compare(pass);
    this.rl.close();
    console.log("Password verification: ", isValid);
  }
}
