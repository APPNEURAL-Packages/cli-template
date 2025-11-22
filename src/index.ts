import { Command } from "commander";
import { registerTemplateCommands } from "./commands/template.js";

export default function register(program: Command): void {
  registerTemplateCommands(program);
}
