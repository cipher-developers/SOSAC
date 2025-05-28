import { generate } from "openapi-typescript-codegen";
import axios from "axios";
import dotenv from "dotenv";
dotenv.config();

const startGenerator = async () => {
  const response = await axios.get(
    `${process.env.VITE_APP_API_BASE_URL}/api/hello`

  ); // or wherever your Swagger/OpenAPI spec is

  const fullSpec = response.data;

  // Filter out `/upload` paths
  const filteredPaths = Object.fromEntries(
    Object.entries(fullSpec.paths).filter(
      ([path]) => !path.startsWith("/upload")
    )
  );

  // Rebuild a complete OpenAPI document
  const cleanedSpec = {
    ...fullSpec,
    paths: filteredPaths,
  };

  delete cleanedSpec.servers
  // Now pass the file path to the generator
  generate({
    input: cleanedSpec,
    output: "./generated",
    httpClient: "axios",
  });
};

startGenerator();
