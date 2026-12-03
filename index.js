import express from "express";
import routes from "./routes/projects.route.js";
import morgan from "morgan";

const app = express();
const port = 3000;

app.use(morgan("dev"));
app.use(express.json());

app.use("/api", routes);

app.listen(port, () => {
    console.log(`Server running on port ${port}`);
});