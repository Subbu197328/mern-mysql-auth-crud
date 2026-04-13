const db = require("../config/db");

// CREATE
exports.createItem = async (req, res) => {
  try {
    const { title, description } = req.body;

    await db.query(
      "INSERT INTO items (user_id, title, description) VALUES (?, ?, ?)",
      [req.user.id, title, description]
    );

    res.json({ msg: "Item added" });

  } catch (err) {
    res.status(500).json({ msg: "Server error" });
  }
};

// GET ALL
exports.getItems = async (req, res) => {
  try {
    const [items] = await db.query(
      "SELECT * FROM items WHERE user_id=?",
      [req.user.id]
    );

    res.json(items);

  } catch (err) {
    res.status(500).json({ msg: "Server error" });
  }
};

// UPDATE
exports.updateItem = async (req, res) => {
  try {
    const { title, description, status } = req.body;

    await db.query(
      "UPDATE items SET title=?, description=?, status=? WHERE id=? AND user_id=?",
      [title, description, status, req.params.id, req.user.id]
    );

    res.json({ msg: "Item updated" });

  } catch (err) {
    res.status(500).json({ msg: "Server error" });
  }
};

// DELETE
exports.deleteItem = async (req, res) => {
  try {
    await db.query(
      "DELETE FROM items WHERE id=? AND user_id=?",
      [req.params.id, req.user.id]
    );

    res.json({ msg: "Item deleted" });

  } catch (err) {
    res.status(500).json({ msg: "Server error" });
  }
};
// GET STATS
exports.getStats = async (req, res) => {
  try {
    const [rows] = await db.query(
      `SELECT 
        COUNT(*) as total,
        SUM(status='active') as active,
        SUM(status='pending') as pending,
        SUM(status='completed') as completed
       FROM items WHERE user_id=?`,
      [req.user.id]
    );

    res.json(rows[0]);

  } catch (err) {
    console.log(err);
    res.status(500).json({ msg: "Server error" });
  }
};