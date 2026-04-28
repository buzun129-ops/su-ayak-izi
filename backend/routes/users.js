const router = require("express").Router();
const ctrl   = require("../controllers/userController");

router.get  ("/:sessionId",         ctrl.getUser);
router.patch("/:sessionId",         ctrl.updateUser);
router.post ("/:sessionId/history", ctrl.addHistory);

module.exports = router;
