const express = require("express");
const router = express.Router();

const auth = require("../middleware/auth");
const itemController = require("../controllers/itemController");

router.post("/", auth, itemController.createItem);
router.get("/", auth, itemController.getItems);

// ✅ ADD THIS LINE
router.get("/stats", auth, itemController.getStats);

router.put("/:id", auth, itemController.updateItem);
router.delete("/:id", auth, itemController.deleteItem);

module.exports = router;