
import { generate } from "openapi-typescript-codegen";
import axios from "axios";
import dotenv from "dotenv";
dotenv.config();

const startGenerator = async () => {
  // Make a GET request to the API
  // const encodedCredentials = Buffer.from(
  //   `${process.env.VITE_CLOUD_API_OPEN_AI_JSON_USER}:${process.env.VITE_CLOUD_API_OPEN_AI_JSON_PASSWORD}`
  // ).toString('base64');

  try {
    const response = await axios.get(
      `http://192.168.1.7:8100/api/docs-json`
      // {
      //   headers: {
      //     Authorization: `Basic ${encodedCredentials}`
      //   }
      // }
    );
    // Extract the data from the response

    generate({
      input: response?.data,
      output: "./generated",
      httpClient: "axios",
    });
  } catch (error) {
    // eslint-disable-next-line no-console
    console.debug(error.message);
  }
};

startGenerator();