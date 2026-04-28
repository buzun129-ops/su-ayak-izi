const router = require("express").Router();
const ctrl   = require("../controllers/statsController");

router.get("/overview", ctrl.getOverview);
router.get("/top",      ctrl.getTopProducts);

module.exports = router;
