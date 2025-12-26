import express from "express";
import { config } from "dotenv";
import userRouter from "./routes/users.routes.js"
import postRouter from "./routes/posts.routes.js"

config();

const app = express();
app.use(express.json());

app.use(userRouter)
app.use(postRouter)



app.listen(process.env.PORT, () =>
  console.log(`Server is running on port ${process.env.PORT}`)
);
