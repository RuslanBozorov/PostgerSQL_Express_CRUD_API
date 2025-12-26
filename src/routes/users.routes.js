import { Router } from "express";
import userController from  "../controller/users.controller.js"
const router = Router()

router
    .get("/users/:userId",userController.getById)
    .get("/users",userController.GET)
    .post("/users",userController.POST)
    .delete("/users/:id",userController.DELETE)
    .put("/users/:id",userController.PUT)
export default router 