const router = require("express").Router();
const ctrl   = require("../controllers/cartController");

router.get   ("/:sessionId",            ctrl.getCart);
router.post  ("/:sessionId/items",      ctrl.addItem);
router.patch ("/:sessionId/items/:itemId", ctrl.updateItem);
router.delete("/:sessionId/items/:itemId", ctrl.removeItem);
router.delete("/:sessionId",            ctrl.clearCart);

module.exports = router;
