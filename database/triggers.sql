USE placementpulse;

DELIMITER $$

CREATE TRIGGER trg_offer_accepted
AFTER UPDATE ON offers
FOR EACH ROW
BEGIN
    IF NEW.offer_status = 'accepted' AND OLD.offer_status <> 'accepted' THEN
        UPDATE students s
        JOIN applications a ON a.student_id = s.student_id
        SET s.placement_status = 'placed',
            a.status = 'selected'
        WHERE a.application_id = NEW.application_id;

        INSERT INTO audit_logs (action, entity_name, entity_id, old_value, new_value)
        VALUES ('OFFER_ACCEPTED', 'offers', NEW.offer_id,
                JSON_OBJECT('offer_status', OLD.offer_status),
                JSON_OBJECT('offer_status', NEW.offer_status));
    END IF;
END$$

CREATE TRIGGER trg_application_submitted
AFTER INSERT ON applications
FOR EACH ROW
BEGIN
    INSERT INTO audit_logs (action, entity_name, entity_id, new_value)
    VALUES ('APPLICATION_SUBMITTED', 'applications', NEW.application_id,
            JSON_OBJECT('student_id', NEW.student_id, 'drive_id', NEW.drive_id, 'status', NEW.status));
END$$

CREATE TRIGGER trg_application_status_audit
AFTER UPDATE ON applications
FOR EACH ROW
BEGIN
    IF NEW.status <> OLD.status THEN
        INSERT INTO audit_logs (action, entity_name, entity_id, old_value, new_value)
        VALUES ('APPLICATION_STATUS_CHANGED', 'applications', NEW.application_id,
                JSON_OBJECT('status', OLD.status),
                JSON_OBJECT('status', NEW.status));
    END IF;
END$$

CREATE TRIGGER trg_interview_completed
AFTER UPDATE ON interview_results
FOR EACH ROW
BEGIN
    IF NEW.result_status IN ('passed', 'failed', 'absent') AND OLD.result_status = 'pending' THEN
        INSERT INTO audit_logs (action, entity_name, entity_id, old_value, new_value)
        VALUES ('INTERVIEW_COMPLETED', 'interview_results', NEW.result_id,
                JSON_OBJECT('result_status', OLD.result_status),
                JSON_OBJECT('result_status', NEW.result_status, 'score', NEW.score));
    END IF;
END$$

DELIMITER ;
