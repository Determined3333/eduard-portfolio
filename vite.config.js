import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig(() => {
  const repository = process.env.GITHUB_REPOSITORY;
  const repositoryName = repository?.split("/")[1];

  return {
    plugins: [react()],
    base: repositoryName ? `/${repositoryName}/` : "./",
  };
});
