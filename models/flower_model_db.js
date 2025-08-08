const mongoose = require('mongoose');
const deasync = require('deasync');

// Connect to MongoDB
const MONGO_URL = process.env.MONGO_URL || 'mongodb://127.0.0.1:27017/flowers';
mongoose.connect(MONGO_URL, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
});

// Define schema and model
const flowerSchema = new mongoose.Schema({
  category: String,
  price: Number,
  instructions: String,
  photo: String,
  name: String,
  productId: Number,
});

const Flower = mongoose.model('Flower', flowerSchema, 'flowers');

function getFlowers() {
  let flowers;
  let done = false;
  Flower.find().lean().exec((err, docs) => {
    if (err) throw err;
    flowers = docs;
    done = true;
  });
  deasync.loopWhile(() => !done);
  return flowers;
}

function getFlowerById(id) {
  let flower;
  let done = false;
  Flower.findOne({ productId: Number(id) }).lean().exec((err, doc) => {
    if (err) throw err;
    flower = doc;
    done = true;
  });
  deasync.loopWhile(() => !done);
  return flower;
}

const IMAGES_URL = "https://services.hanselandpetal.com/photos";

module.exports = {
  getFlowers,
  getFlowerById,
  IMAGES_URL,
  Flower,
};
