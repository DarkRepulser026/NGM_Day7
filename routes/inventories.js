var express = require('express');
var router = express.Router();
let mongoose = require('mongoose');
let productModel = require('../schemas/products');
let inventoryModel = require('../schemas/inventories');

let populateProduct = {
  path: 'product'
}

router.get('/', async function (req, res, next) {
  let data = await inventoryModel.find().populate(populateProduct)
  res.send(data);
});

router.get('/:id', async function (req, res, next) {
  try {
    let id = req.params.id;
    let inventory = await inventoryModel.findById(id).populate(populateProduct)
    if (inventory) {
      res.send(inventory)
    } else {
      res.status(404).send('ID NOT FOUND')
    }
  } catch (error) {
    res.status(404).send(error.message)
  }
});

router.post('/add-stock', async function (req, res, next) {
  try {
    let product = req.body.product;
    let quantity = Number(req.body.quantity);

    if (!mongoose.Types.ObjectId.isValid(product) || !Number.isFinite(quantity) || quantity <= 0) {
      res.status(400).send({
        message: 'du lieu khong hop le'
      })
      return;
    }

    let productItem = await productModel.findById(product);
    if (!productItem) {
      res.status(404).send({
        message: 'product not found'
      })
      return;
    }

    let inventory = await inventoryModel.findOneAndUpdate(
      { product: productItem._id },
      {
        $inc: {
          stock: quantity
        },
        $setOnInsert: {
          product: productItem._id,
          reserved: 0,
          soldCount: 0
        }
      },
      {
        new: true,
        upsert: true,
        setDefaultsOnInsert: true
      }
    ).populate(populateProduct)

    res.send(inventory)
  } catch (error) {
    res.status(400).send({
      message: error.message
    })
  }
});

router.post('/remove-stock', async function (req, res, next) {
  try {
    let product = req.body.product;
    let quantity = Number(req.body.quantity);

    if (!mongoose.Types.ObjectId.isValid(product) || !Number.isFinite(quantity) || quantity <= 0) {
      res.status(400).send({
        message: 'du lieu khong hop le'
      })
      return;
    }

    let productItem = await productModel.findById(product);
    if (!productItem) {
      res.status(404).send({
        message: 'product not found'
      })
      return;
    }

    let inventory = await inventoryModel.findOneAndUpdate(
      {
        product: productItem._id,
        stock: {
          $gte: quantity
        }
      },
      {
        $inc: {
          stock: -quantity
        }
      },
      {
        new: true
      }
    ).populate(populateProduct)

    if (!inventory) {
      let currentInventory = await inventoryModel.findOne({ product: productItem._id })
      if (!currentInventory) {
        res.status(404).send({
          message: 'inventory not found'
        })
        return;
      }

      res.status(400).send({
        message: 'stock khong du'
      })
      return;
    }

    res.send(inventory)
  } catch (error) {
    res.status(400).send({
      message: error.message
    })
  }
});

router.post('/reservation', async function (req, res, next) {
  try {
    let product = req.body.product;
    let quantity = Number(req.body.quantity);

    if (!mongoose.Types.ObjectId.isValid(product) || !Number.isFinite(quantity) || quantity <= 0) {
      res.status(400).send({
        message: 'du lieu khong hop le'
      })
      return;
    }

    let productItem = await productModel.findById(product);
    if (!productItem) {
      res.status(404).send({
        message: 'product not found'
      })
      return;
    }

    let inventory = await inventoryModel.findOneAndUpdate(
      {
        product: productItem._id,
        stock: {
          $gte: quantity
        }
      },
      {
        $inc: {
          stock: -quantity,
          reserved: quantity
        }
      },
      {
        new: true
      }
    ).populate(populateProduct)

    if (!inventory) {
      let currentInventory = await inventoryModel.findOne({ product: productItem._id })
      if (!currentInventory) {
        res.status(404).send({
          message: 'inventory not found'
        })
        return;
      }

      res.status(400).send({
        message: 'stock khong du'
      })
      return;
    }

    res.send(inventory)
  } catch (error) {
    res.status(400).send({
      message: error.message
    })
  }
});

router.post('/sold', async function (req, res, next) {
  try {
    let product = req.body.product;
    let quantity = Number(req.body.quantity);

    if (!mongoose.Types.ObjectId.isValid(product) || !Number.isFinite(quantity) || quantity <= 0) {
      res.status(400).send({
        message: 'du lieu khong hop le'
      })
      return;
    }

    let productItem = await productModel.findById(product);
    if (!productItem) {
      res.status(404).send({
        message: 'product not found'
      })
      return;
    }

    let inventory = await inventoryModel.findOneAndUpdate(
      {
        product: productItem._id,
        reserved: {
          $gte: quantity
        }
      },
      {
        $inc: {
          reserved: -quantity,
          soldCount: quantity
        }
      },
      {
        new: true
      }
    ).populate(populateProduct)

    if (!inventory) {
      let currentInventory = await inventoryModel.findOne({ product: productItem._id })
      if (!currentInventory) {
        res.status(404).send({
          message: 'inventory not found'
        })
        return;
      }

      res.status(400).send({
        message: 'reserved khong du'
      })
      return;
    }

    res.send(inventory)
  } catch (error) {
    res.status(400).send({
      message: error.message
    })
  }
});

module.exports = router;