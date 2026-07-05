const ApiError = require('../utils/api-error');
const asyncHandler = require('../utils/async-handler');
const { getPagination } = require('../utils/pagination');

const createCrudController = (model, options = {}) => ({
  list: asyncHandler(async (req, res) => {
    const { page, limit, offset } = getPagination(req.query);
    const result = await model.findAll({
      search: req.query.search,
      filters: req.query,
      limit,
      offset,
      sortBy: req.query.sortBy || options.defaultSort,
      sortOrder: req.query.sortOrder,
    });

    res.json({
      success: true,
      data: result.rows,
      meta: {
        page,
        limit,
        total: result.total,
        pages: Math.ceil(result.total / limit),
      },
    });
  }),

  get: asyncHandler(async (req, res) => {
    const item = await model.findById(req.params.id);
    if (!item) throw new ApiError(404, `${options.label || 'Resource'} not found`);
    res.json({ success: true, data: item });
  }),

  create: asyncHandler(async (req, res) => {
    const item = await model.create(req.body);
    res.status(201).json({ success: true, data: item });
  }),

  update: asyncHandler(async (req, res) => {
    const existing = await model.findById(req.params.id);
    if (!existing) throw new ApiError(404, `${options.label || 'Resource'} not found`);
    const item = await model.update(req.params.id, req.body);
    res.json({ success: true, data: item });
  }),

  remove: asyncHandler(async (req, res) => {
    const removed = await model.remove(req.params.id);
    if (!removed) throw new ApiError(404, `${options.label || 'Resource'} not found`);
    res.status(204).send();
  }),
});

module.exports = { createCrudController };
