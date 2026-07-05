USE placementpulse;

ALTER TABLE departments
    ADD CONSTRAINT uq_departments_code UNIQUE (department_code),
    ADD CONSTRAINT uq_departments_name UNIQUE (department_name);

ALTER TABLE users
    ADD CONSTRAINT uq_users_email UNIQUE (email);

ALTER TABLE students
    ADD CONSTRAINT uq_students_user UNIQUE (user_id),
    ADD CONSTRAINT uq_students_enrollment UNIQUE (enrollment_no),
    ADD CONSTRAINT fk_students_user FOREIGN KEY (user_id) REFERENCES users(user_id),
    ADD CONSTRAINT fk_students_department FOREIGN KEY (department_id) REFERENCES departments(department_id),
    ADD CONSTRAINT chk_students_cgpa CHECK (cgpa BETWEEN 0.00 AND 10.00);

ALTER TABLE companies
    ADD CONSTRAINT uq_companies_name UNIQUE (company_name);

ALTER TABLE recruiters
    ADD CONSTRAINT fk_recruiters_user FOREIGN KEY (user_id) REFERENCES users(user_id),
    ADD CONSTRAINT fk_recruiters_company FOREIGN KEY (company_id) REFERENCES companies(company_id);

ALTER TABLE placement_drives
    ADD CONSTRAINT fk_drives_company FOREIGN KEY (company_id) REFERENCES companies(company_id),
    ADD CONSTRAINT chk_drives_package CHECK (package_lpa > 0),
    ADD CONSTRAINT chk_drives_min_cgpa CHECK (min_cgpa BETWEEN 0.00 AND 10.00),
    ADD CONSTRAINT chk_drives_deadline CHECK (application_deadline <= drive_date);

ALTER TABLE applications
    ADD CONSTRAINT uq_applications_student_drive UNIQUE (student_id, drive_id),
    ADD CONSTRAINT fk_applications_student FOREIGN KEY (student_id) REFERENCES students(student_id),
    ADD CONSTRAINT fk_applications_drive FOREIGN KEY (drive_id) REFERENCES placement_drives(drive_id);

ALTER TABLE interview_rounds
    ADD CONSTRAINT uq_rounds_drive_order UNIQUE (drive_id, round_order),
    ADD CONSTRAINT fk_rounds_drive FOREIGN KEY (drive_id) REFERENCES placement_drives(drive_id),
    ADD CONSTRAINT chk_rounds_order CHECK (round_order > 0);

ALTER TABLE interview_results
    ADD CONSTRAINT uq_results_application_round UNIQUE (application_id, round_id),
    ADD CONSTRAINT fk_results_application FOREIGN KEY (application_id) REFERENCES applications(application_id),
    ADD CONSTRAINT fk_results_round FOREIGN KEY (round_id) REFERENCES interview_rounds(round_id),
    ADD CONSTRAINT chk_results_score CHECK (score IS NULL OR score BETWEEN 0.00 AND 100.00);

ALTER TABLE offers
    ADD CONSTRAINT uq_offers_application UNIQUE (application_id),
    ADD CONSTRAINT fk_offers_application FOREIGN KEY (application_id) REFERENCES applications(application_id),
    ADD CONSTRAINT chk_offers_lpa CHECK (offered_lpa > 0);

ALTER TABLE skills
    ADD CONSTRAINT uq_skills_name UNIQUE (skill_name);

ALTER TABLE student_skills
    ADD CONSTRAINT uq_student_skills_student_skill UNIQUE (student_id, skill_id),
    ADD CONSTRAINT fk_student_skills_student FOREIGN KEY (student_id) REFERENCES students(student_id),
    ADD CONSTRAINT fk_student_skills_skill FOREIGN KEY (skill_id) REFERENCES skills(skill_id);

ALTER TABLE notifications
    ADD CONSTRAINT fk_notifications_user FOREIGN KEY (user_id) REFERENCES users(user_id);

ALTER TABLE audit_logs
    ADD CONSTRAINT fk_audit_logs_user FOREIGN KEY (user_id) REFERENCES users(user_id);
