USE placementpulse;

DELIMITER $$

CREATE PROCEDURE ApplyForDrive(IN p_student_id INT, IN p_drive_id INT)
BEGIN
    DECLARE v_cgpa DECIMAL(3,2);
    DECLARE v_min_cgpa DECIMAL(3,2);
    DECLARE v_deadline DATE;

    SELECT cgpa INTO v_cgpa FROM students WHERE student_id = p_student_id;
    SELECT min_cgpa, application_deadline INTO v_min_cgpa, v_deadline
    FROM placement_drives
    WHERE drive_id = p_drive_id;

    IF v_cgpa IS NULL OR v_min_cgpa IS NULL THEN
        SIGNAL SQLSTATE '45000' SET MESSAGE_TEXT = 'Invalid student or drive';
    ELSEIF CURDATE() > v_deadline THEN
        SIGNAL SQLSTATE '45000' SET MESSAGE_TEXT = 'Application deadline has passed';
    ELSEIF v_cgpa < v_min_cgpa THEN
        SIGNAL SQLSTATE '45000' SET MESSAGE_TEXT = 'Student does not meet minimum CGPA';
    ELSE
        INSERT INTO applications (student_id, drive_id, status)
        VALUES (p_student_id, p_drive_id, 'submitted');

        UPDATE students
        SET placement_status = 'active'
        WHERE student_id = p_student_id AND placement_status = 'not_applied';
    END IF;
END$$

CREATE PROCEDURE GenerateDepartmentReport(IN p_department_id INT)
BEGIN
    SELECT
        d.department_name,
        COUNT(s.student_id) AS total_students,
        SUM(CASE WHEN s.placement_status = 'placed' THEN 1 ELSE 0 END) AS placed_students,
        ROUND(AVG(s.cgpa), 2) AS average_cgpa,
        ROUND(AVG(CASE WHEN o.offer_status = 'accepted' THEN o.offered_lpa END), 2) AS average_package
    FROM departments d
    LEFT JOIN students s ON s.department_id = d.department_id
    LEFT JOIN applications a ON a.student_id = s.student_id
    LEFT JOIN offers o ON o.application_id = a.application_id
    WHERE d.department_id = p_department_id
    GROUP BY d.department_name;
END$$

CREATE PROCEDURE GetStudentOffers(IN p_student_id INT)
BEGIN
    SELECT
        c.company_name,
        pd.role_offered,
        o.offered_lpa,
        o.offer_date,
        o.joining_date,
        o.offer_status
    FROM offers o
    JOIN applications a ON a.application_id = o.application_id
    JOIN placement_drives pd ON pd.drive_id = a.drive_id
    JOIN companies c ON c.company_id = pd.company_id
    WHERE a.student_id = p_student_id
    ORDER BY o.offer_date DESC;
END$$

CREATE PROCEDURE CalculatePlacement()
BEGIN
    SELECT
        COUNT(*) AS total_students,
        SUM(CASE WHEN placement_status = 'placed' THEN 1 ELSE 0 END) AS placed_students,
        ROUND(100 * SUM(CASE WHEN placement_status = 'placed' THEN 1 ELSE 0 END) / NULLIF(COUNT(*), 0), 2) AS placement_percentage
    FROM students;
END$$

CREATE PROCEDURE GenerateCompanyReport(IN p_company_id INT)
BEGIN
    SELECT
        c.company_name,
        COUNT(DISTINCT pd.drive_id) AS total_drives,
        COUNT(DISTINCT a.application_id) AS applications_received,
        COUNT(DISTINCT CASE WHEN a.status = 'shortlisted' THEN a.application_id END) AS shortlisted_students,
        COUNT(DISTINCT o.offer_id) AS offers_made,
        ROUND(AVG(o.offered_lpa), 2) AS average_package
    FROM companies c
    LEFT JOIN placement_drives pd ON pd.company_id = c.company_id
    LEFT JOIN applications a ON a.drive_id = pd.drive_id
    LEFT JOIN offers o ON o.application_id = a.application_id
    WHERE c.company_id = p_company_id
    GROUP BY c.company_name;
END$$

DELIMITER ;
