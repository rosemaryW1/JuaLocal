const express = require('express');
const router = express.Router();

router.get('/', (req, res) => {
  res.json({ message: 'Products routes - Coming soon' });
});

module.exports = router;
