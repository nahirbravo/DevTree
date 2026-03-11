import "dotenv/config";
import colors from "colors";
import app from "./server.js";
import { env } from "./config/env.js";

const port = env.PORT;

//server
app.listen(port, () => {
  console.log(colors.magenta.italic(`Server started on port ${port}`));
});
