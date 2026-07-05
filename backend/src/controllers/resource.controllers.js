const { createCrudController } = require('./crud.controller');
const Models = require('../models/resource.models');

module.exports = {
  departments: createCrudController(Models.Departments, { label: 'Department', defaultSort: 'department_id' }),
  students: createCrudController(Models.Students, { label: 'Student', defaultSort: 'student_id' }),
  companies: createCrudController(Models.Companies, { label: 'Company', defaultSort: 'company_id' }),
  recruiters: createCrudController(Models.Recruiters, { label: 'Recruiter', defaultSort: 'recruiter_id' }),
  drives: createCrudController(Models.Drives, { label: 'Placement drive', defaultSort: 'drive_id' }),
  applications: createCrudController(Models.Applications, { label: 'Application', defaultSort: 'application_id' }),
  interviewRounds: createCrudController(Models.InterviewRounds, { label: 'Interview round', defaultSort: 'round_id' }),
  interviewResults: createCrudController(Models.InterviewResults, { label: 'Interview result', defaultSort: 'result_id' }),
  offers: createCrudController(Models.Offers, { label: 'Offer', defaultSort: 'offer_id' }),
  notifications: createCrudController(Models.Notifications, { label: 'Notification', defaultSort: 'notification_id' }),
};
