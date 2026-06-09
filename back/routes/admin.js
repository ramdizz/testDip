const express = require("express");
const router = express.Router();
const Item = require("../models/ItemSchema");
const multer = require("multer");
const { cookieAuth } = require("../auth/middleware");

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, "./images");
  },
  filename: function (req, file, cb) {
    const filename = Date.now() + "-" + file.fieldname;
    cb(null, filename);
  },
});

const upload = multer({ storage: storage });
router.post(
  "/createItem",
  cookieAuth,
  upload.single("coverImage"),
  async (req, res) => {
    try {
      const {
        title,
        author,
        description,
        price,
        stock,
        isFeautred,
        category,
        discountPercent,
        isOnSale,
      } = req.body;

      if (!title || !author || !description || !price || !stock) {
        return res
          .status(400)
          .json({ error: "Все поля должны быть заполнены" });
      }

      const newItem = new Item({
        title,
        author,
        description,
        price,
        stock,
        isFeautred,
        isOnSale,
        discountPercent,
        category,
        coverImage: req.file?.filename,
      });

      await newItem.save();
      res.status(201).json({ message: "Товар создан", item: newItem });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  },
);

router.get("/getItems", cookieAuth, async (req, res) => {
  try {
    if (req.user.role !== "admin") {
      return res.status(403).json({ message: "Доступ запрщен. Вы не админ." });
    }
    const items = await Item.find().populate("category", "name");

    return res.json(items);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.get("/:id", async (req, res) => {
  try {
    const item = await Item.findById(req.params.id).populate(
      "category",
      "name",
    );
    if (!item) {
      return res.status(404).json({ message: "Товары не найдены" });
    }

    return res.json(item);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.put("/updateItem/:id", async (req, res) => {
  try {
    const item = await Item.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
    }).populate("category", "name");

    if (!item) {
      return res.status(404).json({ message: "Товар не найден" });
    }
    res.json({ message: "Товар обновлен", item });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.delete("/deleteItem/:id", async (req, res) => {
  try {
    const item = await Item.findByIdAndDelete(req.params.id);

    if (!item) {
      return res.status(404).json({ message: "Товар не найден" });
    }

    res.json({ message: "Товар удален" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
