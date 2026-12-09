const express = require("express");
const router = express.Router();

const {register_user,login_user} = require("../controllers/auth.controller");

// const auth_middleware = require("../middlewares/auth.middleware");
// const role_middleware = require("../middlewares/role.middleware");
router.post("/register", register_user);
router.post("/login", login_user);

// router.get("/profile", auth_middleware, get_profile);

// router.get(
//     "/admin/dashboard",
//     auth_middleware,
//     role_middleware(["admin"]),
//     get_admin_dashboard
// );

module.exports=router;