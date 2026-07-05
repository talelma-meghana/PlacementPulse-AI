const { pool } = require('../config/db');

const buildWhere = (filters) => {
  const entries = Object.entries(filters).filter(([, value]) => value !== undefined && value !== '');
  if (!entries.length) return { clause: '', params: {} };

  const params = {};
  const parts = entries.map(([key, value]) => {
    params[key] = value;
    return `${key} = :${key}`;
  });

  return { clause: `WHERE ${parts.join(' AND ')}`, params };
};

const createBaseModel = ({ table, idColumn, searchable = [], allowedFilters = [] }) => ({
  async findAll({ search, filters = {}, limit, offset, sortBy = idColumn, sortOrder = 'DESC' }) {
    const safeSortOrder = String(sortOrder).toUpperCase() === 'ASC' ? 'ASC' : 'DESC';
    const safeSortBy = /^[a-zA-Z0-9_]+$/.test(sortBy) ? sortBy : idColumn;
    const filterMap = {};
    allowedFilters.forEach((field) => {
      if (filters[field] !== undefined) filterMap[field] = filters[field];
    });

    const where = buildWhere(filterMap);
    const params = { ...where.params, limit: Number(limit), offset: Number(offset) };
    const searchParts = [];

    if (search && searchable.length) {
      params.search = `%${search}%`;
      searchParts.push(`(${searchable.map((field) => `${field} LIKE :search`).join(' OR ')})`);
    }

    const clauses = [where.clause.replace('WHERE ', ''), ...searchParts].filter(Boolean);
    const finalWhere = clauses.length ? `WHERE ${clauses.join(' AND ')}` : '';
    const [rows] = await pool.execute(
      `SELECT * FROM ${table} ${finalWhere} ORDER BY ${safeSortBy} ${safeSortOrder} LIMIT :limit OFFSET :offset`,
      params,
    );
    const [countRows] = await pool.execute(`SELECT COUNT(*) AS total FROM ${table} ${finalWhere}`, params);
    return { rows, total: countRows[0].total };
  },

  async findById(id) {
    const [rows] = await pool.execute(`SELECT * FROM ${table} WHERE ${idColumn} = :id`, { id });
    return rows[0] || null;
  },

  async create(data) {
    const keys = Object.keys(data).filter((key) => data[key] !== undefined);
    const placeholders = keys.map((key) => `:${key}`).join(', ');
    const columns = keys.join(', ');
    const [result] = await pool.execute(
      `INSERT INTO ${table} (${columns}) VALUES (${placeholders})`,
      data,
    );
    return this.findById(result.insertId);
  },

  async update(id, data) {
    const keys = Object.keys(data).filter((key) => data[key] !== undefined);
    if (!keys.length) return this.findById(id);
    const assignments = keys.map((key) => `${key} = :${key}`).join(', ');
    await pool.execute(
      `UPDATE ${table} SET ${assignments} WHERE ${idColumn} = :id`,
      { ...data, id },
    );
    return this.findById(id);
  },

  async remove(id) {
    const [result] = await pool.execute(`DELETE FROM ${table} WHERE ${idColumn} = :id`, { id });
    return result.affectedRows > 0;
  },
});

module.exports = { createBaseModel };
