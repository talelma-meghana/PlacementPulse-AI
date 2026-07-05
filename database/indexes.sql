USE placementpulse;

CREATE INDEX idx_users_role ON users(role);
CREATE INDEX idx_students_department_year ON students(department_id, graduation_year);
CREATE INDEX idx_students_status ON students(placement_status);
CREATE INDEX idx_companies_industry ON companies(industry);
CREATE INDEX idx_drives_company_status ON placement_drives(company_id, status);
CREATE INDEX idx_drives_date ON placement_drives(drive_date);
CREATE INDEX idx_applications_status ON applications(status);
CREATE INDEX idx_applications_drive_status ON applications(drive_id, status);
CREATE INDEX idx_results_status ON interview_results(result_status);
CREATE INDEX idx_offers_status ON offers(offer_status);
CREATE INDEX idx_offers_date ON offers(offer_date);
CREATE INDEX idx_skills_category ON skills(skill_category);
CREATE INDEX idx_notifications_user_read ON notifications(user_id, is_read);
CREATE INDEX idx_audit_logs_entity ON audit_logs(entity_name, entity_id);
