import categoryModel from './category.model.js'

const createCategory = async (req, res) => {
  try {
    const { name, description, parentCategory, isActive,slug } = req.body;
    // Logic to create a new category
    const newCategory = { name, description, parentCategory, isActive,slug };
    // Assuming you have a function to save the category to your database
    const createdCategory = await categoryModel.create(newCategory);
    res.status(201).json(createdCategory);
  } catch (error) {
    res.status(500).json({ error: error.message || 'Failed to create category' });
  }
};

const getCategories = async (req, res) => {
  try {
    // Logic to retrieve categories from the database
    const categories = await categoryModel.find();
    res.status(200).json(categories);
  } catch (error) {
    res.status(500).json({ error: error.message || 'Failed to retrieve categories' });
  }
};

export { createCategory, getCategories };