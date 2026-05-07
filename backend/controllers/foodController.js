const Food = require('../models/Food');

// @desc    Get all foods
// @route   GET /api/foods
const getFoods = async (req, res) => {
  try {
    const { category, search, sort } = req.query;
    let query = {};

    if (category && category !== 'All') query.category = category;
    if (search) query.name = { $regex: search, $options: 'i' };

    let foods = Food.find(query);

    if (sort === 'price_asc') foods = foods.sort({ price: 1 });
    else if (sort === 'price_desc') foods = foods.sort({ price: -1 });
    else if (sort === 'rating') foods = foods.sort({ rating: -1 });
    else foods = foods.sort({ createdAt: -1 });

    const result = await foods;
    res.json(result);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get single food
// @route   GET /api/foods/:id
const getFoodById = async (req, res) => {
  try {
    const food = await Food.findById(req.params.id);
    if (!food) return res.status(404).json({ message: 'Food not found' });
    res.json(food);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Create food (admin)
// @route   POST /api/foods
const createFood = async (req, res) => {
  try {
    const { name, description, price, category, preparationTime, isAvailable } = req.body;
    const image = req.file ? `/uploads/${req.file.filename}` : '';

    const food = await Food.create({
      name,
      description,
      price,
      category,
      image,
      preparationTime,
      isAvailable,
    });

    res.status(201).json(food);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Update food (admin)
// @route   PUT /api/foods/:id
const updateFood = async (req, res) => {
  try {
    const food = await Food.findById(req.params.id);
    if (!food) return res.status(404).json({ message: 'Food not found' });

    const { name, description, price, category, preparationTime, isAvailable } = req.body;

    food.name = name || food.name;
    food.description = description || food.description;
    food.price = price !== undefined ? price : food.price;
    food.category = category || food.category;
    food.preparationTime = preparationTime || food.preparationTime;
    food.isAvailable = isAvailable !== undefined ? isAvailable : food.isAvailable;
    if (req.file) food.image = `/uploads/${req.file.filename}`;

    const updated = await food.save();
    res.json(updated);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Delete food (admin)
// @route   DELETE /api/foods/:id
const deleteFood = async (req, res) => {
  try {
    const food = await Food.findById(req.params.id);
    if (!food) return res.status(404).json({ message: 'Food not found' });
    await food.deleteOne();
    res.json({ message: 'Food deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { getFoods, getFoodById, createFood, updateFood, deleteFood };
