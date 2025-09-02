const express = require('express');
const router = express.Router();
const {
    createItem,
    getAllItems,
    getItemById,
    updateItem,
    deleteItem
} = require('./controllers/itemController');

router.post('/items', createItem);          // CREATE
router.get('/items', getAllItems);          // READ ALL
router.get('/items/:id', getItemById);      // READ ONE
router.put('/items/:id', updateItem);       // UPDATE
router.delete('/items/:id', deleteItem);    // DELETE

module.exports = router;