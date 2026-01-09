import Content from '../models/Content.js';

// @desc    Get content by slug
// @route   GET /api/content/:slug
export const getContent = async (req, res) => {
  try {
    const content = await Content.findOne({ slug: req.params.slug });
    if (!content) {
        // Return empty default if not found
        return res.json({ title: '', body: '' });
    }
    res.json(content);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Update/Create Content
// @route   POST /api/content
export const saveContent = async (req, res) => {
  const { slug, title, body } = req.body;
  try {
    let content = await Content.findOne({ slug });

    if (content) {
      content.title = title;
      content.body = body;
      await content.save();
    } else {
      content = await Content.create({ slug, title, body });
    }

    res.json(content);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};