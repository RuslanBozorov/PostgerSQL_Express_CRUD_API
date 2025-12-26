import { Router } from "express";
import postsControllers from  "../controller/posts.controller.js"
const router = Router()

router
    .get("/posts/:id",postsControllers.GET_POSTS)
    .post("/posts",postsControllers.POST)
    .put("/posts/:id",postsControllers.PUT)
    .delete("/posts/:id",postsControllers.DELETE)



export default router    