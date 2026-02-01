const express = require("express");
const router = express.Router();
const controller = require("../controllers/menuController");

router.get("/", controller.getMenuItems);
router.get("/search", controller.searchMenuItems);
router.get("/:id", controller.getMenuItemById);
router.post("/", controller.createMenuItem);
router.put("/:id", controller.updateMenuItem);
router.delete("/:id", controller.deleteMenuItem);
router.patch("/:id/availability", controller.toggleAvailability);

module.exports = router;