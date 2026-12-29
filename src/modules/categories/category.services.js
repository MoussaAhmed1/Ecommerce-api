import categoryModel from './category.model.js'
import slugify from  'slugify'

const createCategory = async (req, res) => {
  try {
    const { name, description, parentCategory, isActive } = req.body;
    const slug = slugify(name, { lower: true });
    // Logic to create a new category
    const newCategory = { name, description, parentCategory, isActive, slug };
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

const getCategoryById = async (req, res) => {
    try {
        const { id } = req.params;
        const category = await categoryModel.findById(id);
        if (!category) {
            return res.status(404).json({ error: 'Category not found' });
        }
        res.status(200).json(category);
    } catch (error) {
        res.status(500).json({ error: error.message || 'Failed to retrieve category' });
    }
};

const updateCategory = async (req, res) => {
    try {
        const { id } = req.params;
        const category = await categoryModel.findById(id);
        if (!category) {
            return res.status(404).json({ error: 'Category not found' });
        }
        const { name, description, parentCategory, isActive } = req.body;
        const slug = slugify(name, { lower: true });
        const updatedCategory = await categoryModel.findByIdAndUpdate(id, { name, description, parentCategory, isActive, slug }, { new: true });
        res.status(200).json(updatedCategory);
    } catch (error) {
        res.status(500).json({ error: error.message || 'Failed to update category' });
    }
};

const deleteCategory = async (req,res) => {
    try {
        const { id } = req.params;
        const deletedCategory = await categoryModel.findByIdAndDelete(id);
        if (!deletedCategory) {
            return res.status(404).json({ error: 'Category not found' });
        }
        res.status(200).json({ message: 'Category deleted successfully' });
    } catch (error) {
        res.status(500).json({ error: error.message || 'Failed to delete category' });
    }
};

export { createCategory, getCategories, getCategoryById, updateCategory, deleteCategory };