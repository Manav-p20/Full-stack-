const router = require("express").Router();
const ctrl = require("../controllers/dashboardController");
const { protect } = require("../middleware/auth");

router.get("/states", protect, ctrl.states);
router.get("/sales", protect, ctrl.sales);

module.exports = router;
