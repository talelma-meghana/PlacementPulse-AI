USE placementpulse;

CREATE OR REPLACE VIEW vw_placed_students AS
SELECT
    s.student_id,
    s.enrollment_no,
    u.full_name,
    u.email,
    d.department_name,
    c.company_name,
    pd.role_offered,
    o.offered_lpa,
    o.offer_date
FROM students s
JOIN users u ON u.user_id = s.user_id
JOIN departments d ON d.department_id = s.department_id
JOIN applications a ON a.student_id = s.student_id
JOIN placement_drives pd ON pd.drive_id = a.drive_id
JOIN companies c ON c.company_id = pd.company_id
JOIN offers o ON o.application_id = a.application_id
WHERE o.offer_status = 'accepted';

CREATE OR REPLACE VIEW vw_department_stats AS
SELECT
    d.department_id,
    d.department_name,
    COUNT(s.student_id) AS total_students,
    SUM(CASE WHEN s.placement_status = 'placed' THEN 1 ELSE 0 END) AS placed_students,
    ROUND(100 * SUM(CASE WHEN s.placement_status = 'placed' THEN 1 ELSE 0 END) / NULLIF(COUNT(s.student_id), 0), 2) AS placement_percentage
FROM departments d
LEFT JOIN students s ON s.department_id = d.department_id
GROUP BY d.department_id, d.department_name;

CREATE OR REPLACE VIEW vw_salary_stats AS
SELECT
    d.department_name,
    COUNT(o.offer_id) AS total_offers,
    ROUND(AVG(o.offered_lpa), 2) AS average_lpa,
    MAX(o.offered_lpa) AS highest_lpa,
    MIN(o.offered_lpa) AS lowest_lpa
FROM offers o
JOIN applications a ON a.application_id = o.application_id
JOIN students s ON s.student_id = a.student_id
JOIN departments d ON d.department_id = s.department_id
WHERE o.offer_status = 'accepted'
GROUP BY d.department_name;

CREATE OR REPLACE VIEW vw_recruiter_stats AS
SELECT
    r.recruiter_id,
    u.full_name AS recruiter_name,
    c.company_name,
    COUNT(DISTINCT pd.drive_id) AS drives_managed,
    COUNT(DISTINCT a.application_id) AS applications_received,
    COUNT(DISTINCT o.offer_id) AS offers_released
FROM recruiters r
JOIN users u ON u.user_id = r.user_id
JOIN companies c ON c.company_id = r.company_id
LEFT JOIN placement_drives pd ON pd.company_id = c.company_id
LEFT JOIN applications a ON a.drive_id = pd.drive_id
LEFT JOIN offers o ON o.application_id = a.application_id
GROUP BY r.recruiter_id, u.full_name, c.company_name;

CREATE OR REPLACE VIEW vw_top_companies AS
SELECT
    c.company_id,
    c.company_name,
    c.industry,
    COUNT(o.offer_id) AS accepted_offers,
    ROUND(AVG(o.offered_lpa), 2) AS average_lpa,
    MAX(o.offered_lpa) AS highest_lpa
FROM companies c
JOIN placement_drives pd ON pd.company_id = c.company_id
JOIN applications a ON a.drive_id = pd.drive_id
JOIN offers o ON o.application_id = a.application_id
WHERE o.offer_status = 'accepted'
GROUP BY c.company_id, c.company_name, c.industry
ORDER BY accepted_offers DESC, average_lpa DESC;
