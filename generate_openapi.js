import { generate } from "openapi-typescript-codegen";
import axios from "axios";
import dotenv from "dotenv";
dotenv.config();

const startGenerator = async () => {
  const response = await axios.get(

    `https://jolly-light-c059785613.strapiapp.com/api/hello`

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

  // Now pass the file path to the generator
  generate({
    input: "./openapi.cleaned.json", // ✅ Correct
    output: "./generated",
    httpClient: "axios",
  });
};

startGenerator();
