import { Command } from "commander";
import { logger } from "@appneural/cli-shared";
import { withTelemetry } from "@appneural/cli-shared";
import { withSpinner } from "@appneural/cli-shared";
import { ValidationError } from "@appneural/cli-shared";
import { createProjectFromTemplate, syncTemplates } from "../services/template.service.js";

const AVAILABLE_TEMPLATES = [
  "microservice-rest",
  "microservice-graphql",
  "ui-admin",
  "ui-portal",
  "infra-cdk"
];

export function registerTemplateCommands(program: Command): void {
  const template = program.command("template").description("APPNEURAL template catalogue");

  template
    .command("list")
    .description("List APPNEURAL templates")
    .action(() =>
      withTelemetry("template:list", async () => {
        await withSpinner("Loading APPNEURAL template catalog", async () => {
          await new Promise((resolve) => setTimeout(resolve, 200));
        });
        AVAILABLE_TEMPLATES.forEach((template) => logger.info(`APPNEURAL template: ${template}`));
      })
    );

  template
    .command("sync")
    .description("Sync APPNEURAL template registry")
    .action(() =>
      withTelemetry("template:sync", async () => {
        await withSpinner("Syncing APPNEURAL template registry", syncTemplates);
        logger.success("APPNEURAL template registry synchronized");
      })
    );

  template
    .command("new <template> <project>")
    .description("Generate a project from an APPNEURAL template")
    .action((template: string, project: string) =>
      withTelemetry("template:new", async () => {
        if (!AVAILABLE_TEMPLATES.includes(template)) {
          throw new ValidationError("APPNEURAL template not found", { template });
        }
        if (!project) {
          throw new ValidationError("APPNEURAL project path required");
        }
        await withSpinner("Generating APPNEURAL template", async () =>
          createProjectFromTemplate(template, project)
        );
        logger.success(`APPNEURAL template '${template}' created at ${project}`);
      })
    );
}
