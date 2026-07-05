USE placementpulse;

INSERT INTO departments (department_code, department_name, hod_name) VALUES
('CSE', 'Computer Science and Engineering', 'Dr. Kavita Sharma'),
('IT', 'Information Technology', 'Dr. Rohan Mehta'),
('ECE', 'Electronics and Communication Engineering', 'Dr. Nisha Rao'),
('ME', 'Mechanical Engineering', 'Dr. Arvind Nair');

INSERT INTO users (full_name, email, password_hash, role) VALUES
('Aarav Singh', 'aarav.singh@student.placementpulse.ai', '$2b$10$samplehash', 'student'),
('Isha Verma', 'isha.verma@student.placementpulse.ai', '$2b$10$samplehash', 'student'),
('Kabir Khan', 'kabir.khan@student.placementpulse.ai', '$2b$10$samplehash', 'student'),
('Meera Iyer', 'meera.iyer@student.placementpulse.ai', '$2b$10$samplehash', 'student'),
('Naina Gupta', 'naina.gupta@student.placementpulse.ai', '$2b$10$samplehash', 'student'),
('Placement Officer', 'officer@placementpulse.ai', '$2b$10$samplehash', 'officer'),
('Admin User', 'admin@placementpulse.ai', '$2b$10$samplehash', 'admin'),
('Ritika Recruiter', 'ritika@infosphere.com', '$2b$10$samplehash', 'recruiter'),
('Sameer Recruiter', 'sameer@cloudnova.com', '$2b$10$samplehash', 'recruiter');

INSERT INTO students (user_id, department_id, enrollment_no, graduation_year, cgpa, phone, resume_url, placement_status) VALUES
(1, 1, 'CSE2026001', 2026, 8.72, '9876500001', 'https://example.com/resumes/aarav.pdf', 'active'),
(2, 1, 'CSE2026002', 2026, 9.10, '9876500002', 'https://example.com/resumes/isha.pdf', 'placed'),
(3, 2, 'IT2026001', 2026, 8.30, '9876500003', 'https://example.com/resumes/kabir.pdf', 'active'),
(4, 3, 'ECE2026001', 2026, 7.85, '9876500004', 'https://example.com/resumes/meera.pdf', 'not_applied'),
(5, 4, 'ME2026001', 2026, 8.05, '9876500005', 'https://example.com/resumes/naina.pdf', 'placed');

INSERT INTO companies (company_name, industry, website, headquarters) VALUES
('InfoSphere Technologies', 'Software Services', 'https://infosphere.example.com', 'Bengaluru'),
('CloudNova Labs', 'Cloud Computing', 'https://cloudnova.example.com', 'Hyderabad'),
('DataNest Analytics', 'Data Analytics', 'https://datanest.example.com', 'Pune'),
('AutoGrid Systems', 'Manufacturing Technology', 'https://autogrid.example.com', 'Chennai');

INSERT INTO recruiters (user_id, company_id, designation, phone) VALUES
(8, 1, 'Talent Acquisition Lead', '9876511111'),
(9, 2, 'Campus Recruiter', '9876522222');

INSERT INTO placement_drives (company_id, drive_title, role_offered, job_location, package_lpa, min_cgpa, drive_date, application_deadline, status) VALUES
(1, 'InfoSphere Campus Drive 2026', 'Software Engineer', 'Bengaluru', 8.50, 7.00, '2026-08-20', '2026-08-10', 'open'),
(2, 'CloudNova Graduate Hiring', 'Cloud Associate Engineer', 'Hyderabad', 10.00, 7.50, '2026-09-05', '2026-08-25', 'open'),
(3, 'DataNest Analytics Hiring', 'Data Analyst', 'Pune', 7.20, 7.00, '2026-09-15', '2026-09-01', 'scheduled'),
(4, 'AutoGrid Product Engineering', 'Graduate Engineer Trainee', 'Chennai', 6.80, 6.80, '2026-09-22', '2026-09-08', 'scheduled');

INSERT INTO applications (student_id, drive_id, status) VALUES
(1, 1, 'shortlisted'),
(2, 1, 'selected'),
(3, 2, 'in_process'),
(5, 4, 'selected');

INSERT INTO interview_rounds (drive_id, round_name, round_type, round_order, scheduled_at, max_score) VALUES
(1, 'Online Aptitude', 'aptitude', 1, '2026-08-20 09:30:00', 100.00),
(1, 'Technical Interview', 'technical', 2, '2026-08-20 14:00:00', 100.00),
(2, 'Cloud Fundamentals', 'technical', 1, '2026-09-05 10:00:00', 100.00),
(4, 'HR Discussion', 'hr', 1, '2026-09-22 11:00:00', 100.00);

INSERT INTO interview_results (application_id, round_id, score, result_status, feedback, evaluated_at) VALUES
(1, 1, 82.00, 'passed', 'Strong aptitude performance', '2026-08-20 12:00:00'),
(2, 1, 91.00, 'passed', 'Excellent aptitude score', '2026-08-20 12:05:00'),
(2, 2, 88.00, 'passed', 'Clear problem solving', '2026-08-20 17:30:00'),
(4, 4, 79.00, 'passed', 'Good communication', '2026-09-22 13:00:00');

INSERT INTO offers (application_id, offered_lpa, offer_date, joining_date, offer_status) VALUES
(2, 8.50, '2026-08-21', '2027-07-01', 'accepted'),
(4, 6.80, '2026-09-23', '2027-07-15', 'accepted');

INSERT INTO skills (skill_name, skill_category) VALUES
('JavaScript', 'Programming'),
('React', 'Frontend'),
('Node.js', 'Backend'),
('MySQL', 'Database'),
('Python', 'Programming'),
('Data Analysis', 'Analytics'),
('Cloud Basics', 'Cloud'),
('Communication', 'Soft Skill');

INSERT INTO student_skills (student_id, skill_id, proficiency) VALUES
(1, 1, 'advanced'),
(1, 2, 'intermediate'),
(1, 4, 'advanced'),
(2, 1, 'advanced'),
(2, 3, 'intermediate'),
(2, 4, 'advanced'),
(3, 5, 'intermediate'),
(3, 7, 'intermediate'),
(5, 8, 'advanced');

INSERT INTO notifications (user_id, title, message, notification_type) VALUES
(1, 'Shortlisted', 'You have been shortlisted for InfoSphere Campus Drive 2026.', 'application'),
(2, 'Offer Accepted', 'Your accepted offer has been recorded.', 'offer'),
(3, 'Interview Scheduled', 'CloudNova interview details are available.', 'interview');
