const express = require("express");
const router = express.Router();
const auth = require("../middleware/auth");
const db = require("../config/db");

// ➕ Create item
router.post("/", auth, async (req, res) => {
  const { title, description } = req.body;

  await db.query(
    "INSERT INTO items (user_id, title, description) VALUES (?, ?, ?)",
    [req.user.id, title, description]
  );

  res.json({ msg: "Item added" });
});

// 📥 Get items (only for logged user)
router.get("/", auth, async (req, res) => {
  const [items] = await db.query(
    "SELECT * FROM items WHERE user_id = ?",
    [req.user.id]
  );

  res.json(items);
});

// ✏️ Update item
router.put("/:id", auth, async (req, res) => {
  const { title, description } = req.body;

  await db.query(
    "UPDATE items SET title=?, description=? WHERE id=? AND user_id=?",
    [title, description, req.params.id, req.user.id]
  );

  res.json({ msg: "Item updated" });
});

// ❌ Delete item
router.delete("/:id", auth, async (req, res) => {
  await db.query(
    "DELETE FROM items WHERE id=? AND user_id=?",
    [req.params.id, req.user.id]
  );

  res.json({ msg: "Item deleted" });
});

module.exports = router;