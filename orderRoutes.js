const router = require('express').Router();
const controller = require('../controllers/orderController');
const { protect, adminOnly } = require('../middleware/authMiddleware');

router.post('/', protect, controller.createOrder);
router.get('/mine', protect, controller.myOrders);
router.get('/', protect, adminOnly, controller.allOrders);
router.patch('/:id', protect, adminOnly, controller.updateOrder);

module.exports = router;
