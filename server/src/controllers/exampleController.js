const Example = require('../models/exampleModel');

const getExamples = async (req, res, next) => {
  try {
    const examples = await Example.find();
    res.json({ success: true, data: examples });
  } catch (error) {
    next(error);
  }
};

const createExample = async (req, res, next) => {
  try {
    const { title, description } = req.body;
    const example = new Example({ title, description });
    await example.save();
    res.status(201).json({ success: true, data: example });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getExamples,
  createExample,
};
