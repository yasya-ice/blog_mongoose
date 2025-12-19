import express, { type Express, type Request, type Response } from "express";
import articleController from "./controller/articleController";
import authorController from "./controller/authorController";
import commentController from "./controller/commentController";
import mongoose from "mongoose";


mongoose.connect("mongodb+srv://yaroslavanahorna_db_user:PFJyUfFIqabafn0M@materials.uhg5rkd.mongodb.net/?appName=materials");
const database = mongoose.connection;

database.on('error', (error) => {
  console.log(error)
})

database.once('connected', () => {
  console.log('Database Connected');
})

const app: Express = express();
app.use(express.json())
app.use('/', articleController);
app.use('/', authorController);
app.use('/', commentController);

app.get('/', (req: Request, res: Response) => {
  res.send('Express + TypeScript Server');
});

app.listen(3000,() => {
  console.log(`[server]: Server is running at http://localhost:3000`);
});
