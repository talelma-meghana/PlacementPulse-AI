const { createBaseModel } = require('./base.model');

module.exports = {
  Departments: createBaseModel({
    table: 'departments',
    idColumn: 'department_id',
    searchable: ['department_code', 'department_name', 'hod_name'],
    allowedFilters: ['department_code'],
  }),
  Students: createBaseModel({
    table: 'students',
    idColumn: 'student_id',
    searchable: ['enrollment_no', 'phone'],
    allowedFilters: ['department_id', 'graduation_year', 'placement_status'],
  }),
  Companies: createBaseModel({
    table: 'companies',
    idColumn: 'company_id',
    searchable: ['company_name', 'industry', 'headquarters'],
    allowedFilters: ['industry'],
  }),
  Recruiters: createBaseModel({
    table: 'recruiters',
    idColumn: 'recruiter_id',
    searchable: ['designation', 'phone'],
    allowedFilters: ['company_id', 'user_id'],
  }),
  Drives: createBaseModel({
    table: 'placement_drives',
    idColumn: 'drive_id',
    searchable: ['drive_title', 'role_offered', 'job_location'],
    allowedFilters: ['company_id', 'status'],
  }),
  Applications: createBaseModel({
    table: 'applications',
    idColumn: 'application_id',
    searchable: [],
    allowedFilters: ['student_id', 'drive_id', 'status'],
  }),
  InterviewRounds: createBaseModel({
    table: 'interview_rounds',
    idColumn: 'round_id',
    searchable: ['round_name', 'round_type'],
    allowedFilters: ['drive_id', 'round_type'],
  }),
  InterviewResults: createBaseModel({
    table: 'interview_results',
    idColumn: 'result_id',
    searchable: ['feedback', 'result_status'],
    allowedFilters: ['application_id', 'round_id', 'result_status'],
  }),
  Offers: createBaseModel({
    table: 'offers',
    idColumn: 'offer_id',
    searchable: ['offer_status'],
    allowedFilters: ['application_id', 'offer_status'],
  }),
  Notifications: createBaseModel({
    table: 'notifications',
    idColumn: 'notification_id',
    searchable: ['title', 'message', 'notification_type'],
    allowedFilters: ['user_id', 'notification_type', 'is_read'],
  }),
};
