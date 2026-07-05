CREATE DATABASE IF NOT EXISTS placementpulse;
USE placementpulse;

CREATE TABLE departments (
    department_id INT AUTO_INCREMENT PRIMARY KEY,
    department_code VARCHAR(20) NOT NULL,
    department_name VARCHAR(100) NOT NULL,
    hod_name VARCHAR(100),
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE users (
    user_id INT AUTO_INCREMENT PRIMARY KEY,
    full_name VARCHAR(120) NOT NULL,
    email VARCHAR(150) NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    role ENUM('student', 'admin', 'recruiter', 'officer') NOT NULL,
    is_active BOOLEAN NOT NULL DEFAULT TRUE,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP NULL DEFAULT NULL ON UPDATE CURRENT_TIMESTAMP
);

CREATE TABLE students (
    student_id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    department_id INT NOT NULL,
    enrollment_no VARCHAR(30) NOT NULL,
    graduation_year YEAR NOT NULL,
    cgpa DECIMAL(3,2) NOT NULL,
    phone VARCHAR(20),
    resume_url VARCHAR(255),
    placement_status ENUM('not_applied', 'active', 'placed') NOT NULL DEFAULT 'not_applied',
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE companies (
    company_id INT AUTO_INCREMENT PRIMARY KEY,
    company_name VARCHAR(150) NOT NULL,
    industry VARCHAR(100) NOT NULL,
    website VARCHAR(255),
    headquarters VARCHAR(100),
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE recruiters (
    recruiter_id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    company_id INT NOT NULL,
    designation VARCHAR(100),
    phone VARCHAR(20),
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE placement_drives (
    drive_id INT AUTO_INCREMENT PRIMARY KEY,
    company_id INT NOT NULL,
    drive_title VARCHAR(150) NOT NULL,
    role_offered VARCHAR(120) NOT NULL,
    job_location VARCHAR(120),
    package_lpa DECIMAL(6,2) NOT NULL,
    min_cgpa DECIMAL(3,2) NOT NULL DEFAULT 0.00,
    drive_date DATE NOT NULL,
    application_deadline DATE NOT NULL,
    status ENUM('scheduled', 'open', 'closed', 'completed', 'cancelled') NOT NULL DEFAULT 'scheduled',
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE applications (
    application_id INT AUTO_INCREMENT PRIMARY KEY,
    student_id INT NOT NULL,
    drive_id INT NOT NULL,
    applied_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    status ENUM('submitted', 'shortlisted', 'rejected', 'in_process', 'selected', 'withdrawn') NOT NULL DEFAULT 'submitted'
);

CREATE TABLE interview_rounds (
    round_id INT AUTO_INCREMENT PRIMARY KEY,
    drive_id INT NOT NULL,
    round_name VARCHAR(100) NOT NULL,
    round_type ENUM('aptitude', 'technical', 'hr', 'managerial', 'group_discussion', 'coding') NOT NULL,
    round_order INT NOT NULL,
    scheduled_at DATETIME,
    max_score DECIMAL(5,2) NOT NULL DEFAULT 100.00
);

CREATE TABLE interview_results (
    result_id INT AUTO_INCREMENT PRIMARY KEY,
    application_id INT NOT NULL,
    round_id INT NOT NULL,
    score DECIMAL(5,2),
    result_status ENUM('pending', 'passed', 'failed', 'absent') NOT NULL DEFAULT 'pending',
    feedback TEXT,
    evaluated_at TIMESTAMP NULL DEFAULT NULL
);

CREATE TABLE offers (
    offer_id INT AUTO_INCREMENT PRIMARY KEY,
    application_id INT NOT NULL,
    offered_lpa DECIMAL(6,2) NOT NULL,
    offer_date DATE NOT NULL,
    joining_date DATE,
    offer_status ENUM('pending', 'accepted', 'declined', 'expired') NOT NULL DEFAULT 'pending',
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE skills (
    skill_id INT AUTO_INCREMENT PRIMARY KEY,
    skill_name VARCHAR(100) NOT NULL,
    skill_category VARCHAR(80) NOT NULL
);

CREATE TABLE student_skills (
    student_skill_id INT AUTO_INCREMENT PRIMARY KEY,
    student_id INT NOT NULL,
    skill_id INT NOT NULL,
    proficiency ENUM('beginner', 'intermediate', 'advanced') NOT NULL DEFAULT 'beginner',
    added_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE notifications (
    notification_id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    title VARCHAR(150) NOT NULL,
    message TEXT NOT NULL,
    notification_type ENUM('application', 'drive', 'offer', 'interview', 'system') NOT NULL DEFAULT 'system',
    is_read BOOLEAN NOT NULL DEFAULT FALSE,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE audit_logs (
    audit_id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT,
    action VARCHAR(100) NOT NULL,
    entity_name VARCHAR(100) NOT NULL,
    entity_id INT,
    old_value JSON,
    new_value JSON,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);
