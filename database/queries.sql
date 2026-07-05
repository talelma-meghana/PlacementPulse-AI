USE placementpulse;

-- Basic Queries
-- 001. List all departments.
SELECT * FROM departments ORDER BY department_name;

-- 002. List all active users.
SELECT user_id, full_name, email, role FROM users WHERE is_active = TRUE ORDER BY full_name;

-- 003. List all students with department names.
SELECT s.student_id, u.full_name, s.enrollment_no, d.department_name, s.cgpa
FROM students s
JOIN users u ON u.user_id = s.user_id
JOIN departments d ON d.department_id = s.department_id
ORDER BY u.full_name;

-- 004. Find students with CGPA above 8.0.
SELECT u.full_name, s.enrollment_no, s.cgpa
FROM students s
JOIN users u ON u.user_id = s.user_id
WHERE s.cgpa > 8.00
ORDER BY s.cgpa DESC;

-- 005. List companies by industry.
SELECT company_name, industry, headquarters FROM companies ORDER BY industry, company_name;

-- 006. Show upcoming open drives.
SELECT pd.drive_title, c.company_name, pd.role_offered, pd.drive_date, pd.package_lpa
FROM placement_drives pd
JOIN companies c ON c.company_id = pd.company_id
WHERE pd.status IN ('scheduled', 'open') AND pd.drive_date >= CURDATE()
ORDER BY pd.drive_date;

-- 007. Count students by department.
SELECT d.department_name, COUNT(s.student_id) AS total_students
FROM departments d
LEFT JOIN students s ON s.department_id = d.department_id
GROUP BY d.department_name;

-- 008. Count users by role.
SELECT role, COUNT(*) AS total_users FROM users GROUP BY role;

-- 009. Find drives with package greater than 8 LPA.
SELECT drive_title, role_offered, package_lpa FROM placement_drives WHERE package_lpa > 8.00;

-- 010. List unread notifications.
SELECT u.full_name, n.title, n.created_at
FROM notifications n
JOIN users u ON u.user_id = n.user_id
WHERE n.is_read = FALSE
ORDER BY n.created_at DESC;

-- 011. Show applications submitted today.
SELECT application_id, student_id, drive_id, status
FROM applications
WHERE DATE(applied_at) = CURDATE();

-- 012. Find accepted offers.
SELECT offer_id, application_id, offered_lpa, offer_date FROM offers WHERE offer_status = 'accepted';

-- 013. List skills alphabetically.
SELECT skill_name, skill_category FROM skills ORDER BY skill_name;

-- 014. List students who are not placed.
SELECT u.full_name, s.placement_status
FROM students s
JOIN users u ON u.user_id = s.user_id
WHERE s.placement_status <> 'placed';

-- 015. Find drives by company name.
SELECT c.company_name, pd.drive_title, pd.role_offered, pd.status
FROM companies c
JOIN placement_drives pd ON pd.company_id = c.company_id
WHERE c.company_name LIKE '%Cloud%';

-- 016. List interview rounds in order.
SELECT pd.drive_title, ir.round_name, ir.round_type, ir.round_order
FROM interview_rounds ir
JOIN placement_drives pd ON pd.drive_id = ir.drive_id
ORDER BY pd.drive_title, ir.round_order;

-- 017. Show students graduating in 2026.
SELECT u.full_name, s.enrollment_no, s.graduation_year
FROM students s
JOIN users u ON u.user_id = s.user_id
WHERE s.graduation_year = 2026;

-- 018. List recruiter contacts.
SELECT u.full_name, c.company_name, r.designation, r.phone
FROM recruiters r
JOIN users u ON u.user_id = r.user_id
JOIN companies c ON c.company_id = r.company_id;

-- 019. Show latest audit entries.
SELECT action, entity_name, entity_id, created_at FROM audit_logs ORDER BY created_at DESC LIMIT 20;

-- 020. Find students without a resume URL.
SELECT u.full_name, s.enrollment_no
FROM students s
JOIN users u ON u.user_id = s.user_id
WHERE s.resume_url IS NULL OR s.resume_url = '';

-- Intermediate Queries
-- 021. Count applications per drive.
SELECT pd.drive_title, COUNT(a.application_id) AS total_applications
FROM placement_drives pd
LEFT JOIN applications a ON a.drive_id = pd.drive_id
GROUP BY pd.drive_title
ORDER BY total_applications DESC;

-- 022. Count applications by status.
SELECT status, COUNT(*) AS total FROM applications GROUP BY status ORDER BY total DESC;

-- 023. Average CGPA by department.
SELECT d.department_name, ROUND(AVG(s.cgpa), 2) AS average_cgpa
FROM departments d
JOIN students s ON s.department_id = d.department_id
GROUP BY d.department_name;

-- 024. Eligible students for each drive.
SELECT pd.drive_title, u.full_name, s.cgpa, pd.min_cgpa
FROM placement_drives pd
JOIN students s ON s.cgpa >= pd.min_cgpa
JOIN users u ON u.user_id = s.user_id
ORDER BY pd.drive_title, s.cgpa DESC;

-- 025. Students who applied to each company.
SELECT c.company_name, u.full_name, a.status
FROM applications a
JOIN students s ON s.student_id = a.student_id
JOIN users u ON u.user_id = s.user_id
JOIN placement_drives pd ON pd.drive_id = a.drive_id
JOIN companies c ON c.company_id = pd.company_id
ORDER BY c.company_name, u.full_name;

-- 026. Offer conversion by drive.
SELECT pd.drive_title, COUNT(a.application_id) AS applications, COUNT(o.offer_id) AS offers,
       ROUND(100 * COUNT(o.offer_id) / NULLIF(COUNT(a.application_id), 0), 2) AS offer_conversion_pct
FROM placement_drives pd
LEFT JOIN applications a ON a.drive_id = pd.drive_id
LEFT JOIN offers o ON o.application_id = a.application_id
GROUP BY pd.drive_title;

-- 027. Department-wise placement status counts.
SELECT d.department_name, s.placement_status, COUNT(*) AS total
FROM students s
JOIN departments d ON d.department_id = s.department_id
GROUP BY d.department_name, s.placement_status
ORDER BY d.department_name;

-- 028. Students with advanced skills.
SELECT u.full_name, sk.skill_name
FROM student_skills ss
JOIN students s ON s.student_id = ss.student_id
JOIN users u ON u.user_id = s.user_id
JOIN skills sk ON sk.skill_id = ss.skill_id
WHERE ss.proficiency = 'advanced'
ORDER BY u.full_name;

-- 029. Most common skills.
SELECT sk.skill_name, COUNT(ss.student_id) AS student_count
FROM skills sk
LEFT JOIN student_skills ss ON ss.skill_id = sk.skill_id
GROUP BY sk.skill_name
ORDER BY student_count DESC, sk.skill_name;

-- 030. Companies with no drives.
SELECT c.company_name
FROM companies c
LEFT JOIN placement_drives pd ON pd.company_id = c.company_id
WHERE pd.drive_id IS NULL;

-- 031. Students with no applications.
SELECT u.full_name, s.enrollment_no
FROM students s
JOIN users u ON u.user_id = s.user_id
LEFT JOIN applications a ON a.student_id = s.student_id
WHERE a.application_id IS NULL;

-- 032. Drives closing in the next 14 days.
SELECT drive_title, application_deadline
FROM placement_drives
WHERE application_deadline BETWEEN CURDATE() AND DATE_ADD(CURDATE(), INTERVAL 14 DAY)
ORDER BY application_deadline;

-- 033. Highest package by company.
SELECT c.company_name, MAX(pd.package_lpa) AS highest_package_lpa
FROM companies c
JOIN placement_drives pd ON pd.company_id = c.company_id
GROUP BY c.company_name
ORDER BY highest_package_lpa DESC;

-- 034. Accepted offer details.
SELECT u.full_name, c.company_name, pd.role_offered, o.offered_lpa
FROM offers o
JOIN applications a ON a.application_id = o.application_id
JOIN students s ON s.student_id = a.student_id
JOIN users u ON u.user_id = s.user_id
JOIN placement_drives pd ON pd.drive_id = a.drive_id
JOIN companies c ON c.company_id = pd.company_id
WHERE o.offer_status = 'accepted';

-- 035. Average score by interview round type.
SELECT ir.round_type, ROUND(AVG(res.score), 2) AS average_score
FROM interview_results res
JOIN interview_rounds ir ON ir.round_id = res.round_id
WHERE res.score IS NOT NULL
GROUP BY ir.round_type;

-- 036. Students who failed any interview round.
SELECT DISTINCT u.full_name, pd.drive_title
FROM interview_results res
JOIN applications a ON a.application_id = res.application_id
JOIN students s ON s.student_id = a.student_id
JOIN users u ON u.user_id = s.user_id
JOIN placement_drives pd ON pd.drive_id = a.drive_id
WHERE res.result_status = 'failed';

-- 037. Recruiter drive summary.
SELECT ru.full_name AS recruiter_name, c.company_name, COUNT(pd.drive_id) AS total_drives
FROM recruiters r
JOIN users ru ON ru.user_id = r.user_id
JOIN companies c ON c.company_id = r.company_id
LEFT JOIN placement_drives pd ON pd.company_id = c.company_id
GROUP BY ru.full_name, c.company_name;

-- 038. Students with more than two skills.
SELECT u.full_name, COUNT(ss.skill_id) AS skill_count
FROM students s
JOIN users u ON u.user_id = s.user_id
JOIN student_skills ss ON ss.student_id = s.student_id
GROUP BY u.full_name
HAVING COUNT(ss.skill_id) > 2;

-- 039. Offer acceptance rate.
SELECT ROUND(100 * SUM(offer_status = 'accepted') / NULLIF(COUNT(*), 0), 2) AS acceptance_rate_pct
FROM offers;

-- 040. Drive application funnel.
SELECT pd.drive_title,
       SUM(a.status = 'submitted') AS submitted,
       SUM(a.status = 'shortlisted') AS shortlisted,
       SUM(a.status = 'in_process') AS in_process,
       SUM(a.status = 'selected') AS selected,
       SUM(a.status = 'rejected') AS rejected
FROM placement_drives pd
LEFT JOIN applications a ON a.drive_id = pd.drive_id
GROUP BY pd.drive_title;

-- Advanced Queries
-- 041. Placement percentage by department.
SELECT d.department_name,
       COUNT(s.student_id) AS total_students,
       SUM(s.placement_status = 'placed') AS placed_students,
       ROUND(100 * SUM(s.placement_status = 'placed') / NULLIF(COUNT(s.student_id), 0), 2) AS placement_pct
FROM departments d
LEFT JOIN students s ON s.department_id = d.department_id
GROUP BY d.department_name;

-- 042. Department salary quartile approximation.
SELECT d.department_name,
       MIN(o.offered_lpa) AS min_lpa,
       ROUND(AVG(o.offered_lpa), 2) AS avg_lpa,
       MAX(o.offered_lpa) AS max_lpa
FROM offers o
JOIN applications a ON a.application_id = o.application_id
JOIN students s ON s.student_id = a.student_id
JOIN departments d ON d.department_id = s.department_id
WHERE o.offer_status = 'accepted'
GROUP BY d.department_name;

-- 043. Students eligible for open drives but not applied.
SELECT u.full_name, pd.drive_title
FROM students s
JOIN users u ON u.user_id = s.user_id
JOIN placement_drives pd ON pd.status = 'open' AND s.cgpa >= pd.min_cgpa
LEFT JOIN applications a ON a.student_id = s.student_id AND a.drive_id = pd.drive_id
WHERE a.application_id IS NULL;

-- 044. Companies ranked by accepted offer count.
SELECT c.company_name, COUNT(o.offer_id) AS accepted_offers
FROM companies c
JOIN placement_drives pd ON pd.company_id = c.company_id
JOIN applications a ON a.drive_id = pd.drive_id
JOIN offers o ON o.application_id = a.application_id AND o.offer_status = 'accepted'
GROUP BY c.company_name
ORDER BY accepted_offers DESC;

-- 045. Students selected without accepted offers.
SELECT u.full_name, pd.drive_title, a.status
FROM applications a
JOIN students s ON s.student_id = a.student_id
JOIN users u ON u.user_id = s.user_id
JOIN placement_drives pd ON pd.drive_id = a.drive_id
LEFT JOIN offers o ON o.application_id = a.application_id
WHERE a.status = 'selected' AND (o.offer_id IS NULL OR o.offer_status <> 'accepted');

-- 046. Average interview score for selected students.
SELECT u.full_name, ROUND(AVG(res.score), 2) AS average_score
FROM applications a
JOIN students s ON s.student_id = a.student_id
JOIN users u ON u.user_id = s.user_id
JOIN interview_results res ON res.application_id = a.application_id
WHERE a.status = 'selected'
GROUP BY u.full_name;

-- 047. Department demand by drive eligibility.
SELECT d.department_name, pd.drive_title, COUNT(s.student_id) AS eligible_students
FROM placement_drives pd
JOIN students s ON s.cgpa >= pd.min_cgpa
JOIN departments d ON d.department_id = s.department_id
GROUP BY d.department_name, pd.drive_title;

-- 048. Salary gap between offered package and drive package.
SELECT c.company_name, pd.role_offered, pd.package_lpa, o.offered_lpa,
       ROUND(o.offered_lpa - pd.package_lpa, 2) AS package_difference
FROM offers o
JOIN applications a ON a.application_id = o.application_id
JOIN placement_drives pd ON pd.drive_id = a.drive_id
JOIN companies c ON c.company_id = pd.company_id;

-- 049. Drives with below-average applications.
SELECT pd.drive_title, COUNT(a.application_id) AS applications
FROM placement_drives pd
LEFT JOIN applications a ON a.drive_id = pd.drive_id
GROUP BY pd.drive_title
HAVING COUNT(a.application_id) < (
    SELECT AVG(app_count)
    FROM (
        SELECT COUNT(*) AS app_count
        FROM applications
        GROUP BY drive_id
    ) x
);

-- 050. Companies hiring across multiple roles.
SELECT c.company_name, COUNT(DISTINCT pd.role_offered) AS role_count
FROM companies c
JOIN placement_drives pd ON pd.company_id = c.company_id
GROUP BY c.company_name
HAVING COUNT(DISTINCT pd.role_offered) > 1;

-- Window Function Queries
-- 051. Rank students by CGPA within department.
SELECT u.full_name, d.department_name, s.cgpa,
       RANK() OVER (PARTITION BY d.department_id ORDER BY s.cgpa DESC) AS cgpa_rank
FROM students s
JOIN users u ON u.user_id = s.user_id
JOIN departments d ON d.department_id = s.department_id;

-- 052. Rank companies by average accepted salary.
SELECT c.company_name,
       ROUND(AVG(o.offered_lpa), 2) AS avg_lpa,
       RANK() OVER (ORDER BY AVG(o.offered_lpa) DESC) AS salary_rank
FROM companies c
JOIN placement_drives pd ON pd.company_id = c.company_id
JOIN applications a ON a.drive_id = pd.drive_id
JOIN offers o ON o.application_id = a.application_id
WHERE o.offer_status = 'accepted'
GROUP BY c.company_name;

-- 053. Running total of offers by offer date.
SELECT offer_date, COUNT(*) AS offers_on_date,
       SUM(COUNT(*)) OVER (ORDER BY offer_date) AS running_offer_total
FROM offers
GROUP BY offer_date;

-- 054. Compare each package with overall average.
SELECT offer_id, offered_lpa,
       ROUND(AVG(offered_lpa) OVER (), 2) AS overall_average_lpa,
       ROUND(offered_lpa - AVG(offered_lpa) OVER (), 2) AS difference_from_average
FROM offers;

-- 055. Department top salary using dense rank.
SELECT *
FROM (
    SELECT d.department_name, u.full_name, o.offered_lpa,
           DENSE_RANK() OVER (PARTITION BY d.department_id ORDER BY o.offered_lpa DESC) AS salary_rank
    FROM offers o
    JOIN applications a ON a.application_id = o.application_id
    JOIN students s ON s.student_id = a.student_id
    JOIN users u ON u.user_id = s.user_id
    JOIN departments d ON d.department_id = s.department_id
    WHERE o.offer_status = 'accepted'
) ranked
WHERE salary_rank = 1;

-- 056. Latest application per student.
SELECT *
FROM (
    SELECT u.full_name, a.application_id, a.applied_at,
           ROW_NUMBER() OVER (PARTITION BY s.student_id ORDER BY a.applied_at DESC) AS rn
    FROM applications a
    JOIN students s ON s.student_id = a.student_id
    JOIN users u ON u.user_id = s.user_id
) x
WHERE rn = 1;

-- 057. Percent rank of students by CGPA.
SELECT u.full_name, s.cgpa,
       PERCENT_RANK() OVER (ORDER BY s.cgpa) AS cgpa_percent_rank
FROM students s
JOIN users u ON u.user_id = s.user_id;

-- 058. Lead next drive date by company.
SELECT c.company_name, pd.drive_title, pd.drive_date,
       LEAD(pd.drive_date) OVER (PARTITION BY c.company_id ORDER BY pd.drive_date) AS next_drive_date
FROM placement_drives pd
JOIN companies c ON c.company_id = pd.company_id;

-- 059. Previous offer amount per department.
SELECT d.department_name, u.full_name, o.offered_lpa,
       LAG(o.offered_lpa) OVER (PARTITION BY d.department_id ORDER BY o.offered_lpa) AS previous_offer_lpa
FROM offers o
JOIN applications a ON a.application_id = o.application_id
JOIN students s ON s.student_id = a.student_id
JOIN users u ON u.user_id = s.user_id
JOIN departments d ON d.department_id = s.department_id;

-- 060. NTILE salary buckets.
SELECT offer_id, offered_lpa,
       NTILE(4) OVER (ORDER BY offered_lpa) AS salary_quartile
FROM offers;

-- CTE Queries
-- 061. CTE for placed students.
WITH placed AS (
    SELECT s.student_id, u.full_name
    FROM students s
    JOIN users u ON u.user_id = s.user_id
    WHERE s.placement_status = 'placed'
)
SELECT * FROM placed ORDER BY full_name;

-- 062. CTE for department placement summary.
WITH dept_summary AS (
    SELECT department_id, COUNT(*) AS total_students, SUM(placement_status = 'placed') AS placed_students
    FROM students
    GROUP BY department_id
)
SELECT d.department_name, ds.total_students, ds.placed_students
FROM dept_summary ds
JOIN departments d ON d.department_id = ds.department_id;

-- 063. CTE for high package offers.
WITH high_offers AS (
    SELECT * FROM offers WHERE offered_lpa >= 8.00
)
SELECT COUNT(*) AS high_offer_count FROM high_offers;

-- 064. CTE for skill demand in placed students.
WITH placed_skills AS (
    SELECT sk.skill_name
    FROM students s
    JOIN applications a ON a.student_id = s.student_id
    JOIN offers o ON o.application_id = a.application_id AND o.offer_status = 'accepted'
    JOIN student_skills ss ON ss.student_id = s.student_id
    JOIN skills sk ON sk.skill_id = ss.skill_id
)
SELECT skill_name, COUNT(*) AS demand_count
FROM placed_skills
GROUP BY skill_name
ORDER BY demand_count DESC;

-- 065. CTE for drive funnel.
WITH funnel AS (
    SELECT drive_id, status, COUNT(*) AS total
    FROM applications
    GROUP BY drive_id, status
)
SELECT pd.drive_title, f.status, f.total
FROM funnel f
JOIN placement_drives pd ON pd.drive_id = f.drive_id;

-- 066. CTE for company offer summary.
WITH company_offers AS (
    SELECT c.company_id, c.company_name, COUNT(o.offer_id) AS offers
    FROM companies c
    LEFT JOIN placement_drives pd ON pd.company_id = c.company_id
    LEFT JOIN applications a ON a.drive_id = pd.drive_id
    LEFT JOIN offers o ON o.application_id = a.application_id
    GROUP BY c.company_id, c.company_name
)
SELECT * FROM company_offers ORDER BY offers DESC;

-- 067. CTE for students above department average CGPA.
WITH dept_avg AS (
    SELECT department_id, AVG(cgpa) AS avg_cgpa FROM students GROUP BY department_id
)
SELECT u.full_name, s.cgpa, d.department_name, ROUND(da.avg_cgpa, 2) AS dept_avg_cgpa
FROM students s
JOIN users u ON u.user_id = s.user_id
JOIN departments d ON d.department_id = s.department_id
JOIN dept_avg da ON da.department_id = s.department_id
WHERE s.cgpa > da.avg_cgpa;

-- 068. CTE for stale open drives.
WITH stale_drives AS (
    SELECT * FROM placement_drives
    WHERE status = 'open' AND application_deadline < CURDATE()
)
SELECT drive_title, application_deadline FROM stale_drives;

-- 069. CTE for interview pass rates.
WITH round_counts AS (
    SELECT round_id,
           COUNT(*) AS total_results,
           SUM(result_status = 'passed') AS passed_results
    FROM interview_results
    GROUP BY round_id
)
SELECT ir.round_name, ROUND(100 * rc.passed_results / NULLIF(rc.total_results, 0), 2) AS pass_rate
FROM round_counts rc
JOIN interview_rounds ir ON ir.round_id = rc.round_id;

-- 070. CTE for monthly offer trend.
WITH monthly AS (
    SELECT DATE_FORMAT(offer_date, '%Y-%m') AS offer_month, COUNT(*) AS offers
    FROM offers
    GROUP BY DATE_FORMAT(offer_date, '%Y-%m')
)
SELECT * FROM monthly ORDER BY offer_month;

-- View Queries
-- 071. Read placed students view.
SELECT * FROM vw_placed_students ORDER BY offered_lpa DESC;

-- 072. Read department stats view.
SELECT * FROM vw_department_stats ORDER BY placement_percentage DESC;

-- 073. Read salary stats view.
SELECT * FROM vw_salary_stats ORDER BY average_lpa DESC;

-- 074. Read recruiter stats view.
SELECT * FROM vw_recruiter_stats ORDER BY offers_released DESC;

-- 075. Read top companies view.
SELECT * FROM vw_top_companies LIMIT 10;

-- Stored Procedure Calls
-- 076. Apply for a drive.
CALL ApplyForDrive(1, 2);

-- 077. Generate department report.
CALL GenerateDepartmentReport(1);

-- 078. Get student offers.
CALL GetStudentOffers(2);

-- 079. Calculate overall placement.
CALL CalculatePlacement();

-- 080. Generate company report.
CALL GenerateCompanyReport(1);

-- Analytics Queries
-- 081. Executive dashboard totals.
SELECT
    (SELECT COUNT(*) FROM students) AS total_students,
    (SELECT COUNT(*) FROM students WHERE placement_status = 'placed') AS placed_students,
    (SELECT COUNT(*) FROM companies) AS total_companies,
    (SELECT COUNT(*) FROM offers WHERE offer_status = 'accepted') AS accepted_offers;

-- 082. Executive dashboard salary metrics.
SELECT ROUND(AVG(offered_lpa), 2) AS average_package,
       MAX(offered_lpa) AS highest_package
FROM offers
WHERE offer_status = 'accepted';

-- 083. Highest hiring company.
SELECT c.company_name, COUNT(o.offer_id) AS accepted_offers
FROM companies c
JOIN placement_drives pd ON pd.company_id = c.company_id
JOIN applications a ON a.drive_id = pd.drive_id
JOIN offers o ON o.application_id = a.application_id
WHERE o.offer_status = 'accepted'
GROUP BY c.company_name
ORDER BY accepted_offers DESC
LIMIT 1;

-- 084. Highest salary student.
SELECT u.full_name, c.company_name, o.offered_lpa
FROM offers o
JOIN applications a ON a.application_id = o.application_id
JOIN students s ON s.student_id = a.student_id
JOIN users u ON u.user_id = s.user_id
JOIN placement_drives pd ON pd.drive_id = a.drive_id
JOIN companies c ON c.company_id = pd.company_id
WHERE o.offer_status = 'accepted'
ORDER BY o.offered_lpa DESC
LIMIT 1;

-- 085. Most demanded skill among placed students.
SELECT sk.skill_name, COUNT(*) AS placed_student_count
FROM skills sk
JOIN student_skills ss ON ss.skill_id = sk.skill_id
JOIN students s ON s.student_id = ss.student_id
WHERE s.placement_status = 'placed'
GROUP BY sk.skill_name
ORDER BY placed_student_count DESC
LIMIT 1;

-- 086. Department placement chart data.
SELECT department_name, total_students, placed_students, placement_percentage FROM vw_department_stats;

-- 087. Salary distribution chart data.
SELECT
    CASE
        WHEN offered_lpa < 5 THEN '<5 LPA'
        WHEN offered_lpa < 8 THEN '5-8 LPA'
        WHEN offered_lpa < 12 THEN '8-12 LPA'
        ELSE '12+ LPA'
    END AS salary_bucket,
    COUNT(*) AS offer_count
FROM offers
WHERE offer_status = 'accepted'
GROUP BY salary_bucket
ORDER BY MIN(offered_lpa);

-- 088. Company hiring chart data.
SELECT c.company_name, COUNT(o.offer_id) AS accepted_offers
FROM companies c
LEFT JOIN placement_drives pd ON pd.company_id = c.company_id
LEFT JOIN applications a ON a.drive_id = pd.drive_id
LEFT JOIN offers o ON o.application_id = a.application_id AND o.offer_status = 'accepted'
GROUP BY c.company_name
ORDER BY accepted_offers DESC;

-- 089. Monthly drives chart data.
SELECT DATE_FORMAT(drive_date, '%Y-%m') AS drive_month, COUNT(*) AS total_drives
FROM placement_drives
GROUP BY DATE_FORMAT(drive_date, '%Y-%m')
ORDER BY drive_month;

-- 090. Offer acceptance chart data.
SELECT offer_status, COUNT(*) AS total_offers FROM offers GROUP BY offer_status;

-- Operational Queries
-- 091. Mark notification as read.
UPDATE notifications SET is_read = TRUE WHERE notification_id = 1;

-- 092. Close expired open drives.
UPDATE placement_drives
SET status = 'closed'
WHERE status = 'open' AND application_deadline < CURDATE();

-- 093. Shortlist eligible submitted applications.
UPDATE applications a
JOIN students s ON s.student_id = a.student_id
JOIN placement_drives pd ON pd.drive_id = a.drive_id
SET a.status = 'shortlisted'
WHERE a.status = 'submitted' AND s.cgpa >= pd.min_cgpa;

-- 094. Insert a new skill.
INSERT INTO skills (skill_name, skill_category)
VALUES ('REST APIs', 'Backend');

-- 095. Assign a skill to a student.
INSERT INTO student_skills (student_id, skill_id, proficiency)
SELECT 1, skill_id, 'intermediate'
FROM skills
WHERE skill_name = 'REST APIs';

-- 096. Create an offer for a selected application.
INSERT INTO offers (application_id, offered_lpa, offer_date, joining_date, offer_status)
VALUES (1, 8.50, CURDATE(), DATE_ADD(CURDATE(), INTERVAL 10 MONTH), 'pending');

-- 097. Accept an offer and trigger placement update.
UPDATE offers SET offer_status = 'accepted' WHERE offer_id = 1;

-- 098. Find duplicate-looking users by email domain.
SELECT SUBSTRING_INDEX(email, '@', -1) AS email_domain, COUNT(*) AS user_count
FROM users
GROUP BY SUBSTRING_INDEX(email, '@', -1)
HAVING COUNT(*) > 1;

-- 099. Data quality check for applications without rounds.
SELECT a.application_id, pd.drive_title
FROM applications a
JOIN placement_drives pd ON pd.drive_id = a.drive_id
LEFT JOIN interview_rounds ir ON ir.drive_id = pd.drive_id
WHERE ir.round_id IS NULL;

-- 100. Data quality check for placed students without accepted offers.
SELECT u.full_name, s.student_id
FROM students s
JOIN users u ON u.user_id = s.user_id
LEFT JOIN applications a ON a.student_id = s.student_id
LEFT JOIN offers o ON o.application_id = a.application_id AND o.offer_status = 'accepted'
WHERE s.placement_status = 'placed'
GROUP BY u.full_name, s.student_id
HAVING COUNT(o.offer_id) = 0;
