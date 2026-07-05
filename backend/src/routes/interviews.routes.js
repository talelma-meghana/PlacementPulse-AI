const router = require('express').Router();
const { body, param } = require('express-validator');

const { interviewRounds, interviewResults } = require('../controllers/resource.controllers');
const { authenticate } = require('../middleware/auth.middleware');
const { authorize } = require('../middleware/role.middleware');
const { validate } = require('../middleware/validate.middleware');

const roundCreate = [
  body('drive_id').isInt({ min: 1 }).toInt(),
  body('round_name').trim().notEmpty(),
  body('round_type').isIn(['aptitude', 'technical', 'hr', 'managerial', 'group_discussion', 'coding']),
  body('round_order').isInt({ min: 1 }).toInt(),
  body('scheduled_at').optional({ nullable: true }).isISO8601().toDate(),
  body('max_score').optional().isFloat({ min: 1 }).toFloat(),
];

const resultCreate = [
  body('application_id').isInt({ min: 1 }).toInt(),
  body('round_id').isInt({ min: 1 }).toInt(),
  body('score').optional({ nullable: true }).isFloat({ min: 0, max: 100 }).toFloat(),
  body('result_status').optional().isIn(['pending', 'passed', 'failed', 'absent']),
  body('feedback').optional({ nullable: true }).trim(),
  body('evaluated_at').optional({ nullable: true }).isISO8601().toDate(),
];

router.get('/rounds', authenticate, interviewRounds.list);
router.get('/rounds/:id', authenticate, param('id').isInt({ min: 1 }).toInt(), validate, interviewRounds.get);
router.post('/rounds', authenticate, authorize('admin', 'officer', 'recruiter'), roundCreate, validate, interviewRounds.create);
router.put('/rounds/:id', authenticate, authorize('admin', 'officer', 'recruiter'), [param('id').isInt({ min: 1 }).toInt(), ...roundCreate.map((rule) => rule.optional())], validate, interviewRounds.update);
router.delete('/rounds/:id', authenticate, authorize('admin'), param('id').isInt({ min: 1 }).toInt(), validate, interviewRounds.remove);

router.get('/results', authenticate, interviewResults.list);
router.get('/results/:id', authenticate, param('id').isInt({ min: 1 }).toInt(), validate, interviewResults.get);
router.post('/results', authenticate, authorize('admin', 'officer', 'recruiter'), resultCreate, validate, interviewResults.create);
router.put('/results/:id', authenticate, authorize('admin', 'officer', 'recruiter'), [param('id').isInt({ min: 1 }).toInt(), ...resultCreate.map((rule) => rule.optional())], validate, interviewResults.update);
router.delete('/results/:id', authenticate, authorize('admin'), param('id').isInt({ min: 1 }).toInt(), validate, interviewResults.remove);

module.exports = router;
