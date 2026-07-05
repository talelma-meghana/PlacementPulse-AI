const routerFactory = require('express').Router;
const { param } = require('express-validator');

const { authenticate } = require('../middleware/auth.middleware');
const { authorize } = require('../middleware/role.middleware');
const { validate } = require('../middleware/validate.middleware');

const idRule = param('id').isInt({ min: 1 }).toInt();
const writeRoles = ['admin', 'officer'];

const createCrudRoutes = (controller, validators = {}) => {
  const router = routerFactory();

  router.get('/', authenticate, controller.list);
  router.get('/:id', authenticate, idRule, validate, controller.get);
  router.post('/', authenticate, authorize(...(validators.createRoles || writeRoles)), validators.create || [], validate, controller.create);
  router.put('/:id', authenticate, authorize(...(validators.updateRoles || writeRoles)), [idRule, ...(validators.update || [])], validate, controller.update);
  router.delete('/:id', authenticate, authorize(...(validators.deleteRoles || ['admin'])), idRule, validate, controller.remove);

  return router;
};

module.exports = { createCrudRoutes };
