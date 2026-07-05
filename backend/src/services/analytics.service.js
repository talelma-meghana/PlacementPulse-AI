const { pool } = require('../config/db');

const first = (rows) => rows[0] || {};

const getOverview = async () => {
  const [totals] = await pool.execute(`
    SELECT
      (SELECT COUNT(*) FROM students) AS total_students,
      (SELECT COUNT(*) FROM students WHERE placement_status = 'placed') AS placed_students,
      (SELECT COUNT(*) FROM companies) AS total_companies,
      (SELECT COUNT(*) FROM offers WHERE offer_status = 'accepted') AS accepted_offers,
      (SELECT ROUND(AVG(offered_lpa), 2) FROM offers WHERE offer_status = 'accepted') AS average_package,
      (SELECT MAX(offered_lpa) FROM offers WHERE offer_status = 'accepted') AS highest_package
  `);

  const data = first(totals);
  data.placement_percentage = data.total_students
    ? Number(((data.placed_students / data.total_students) * 100).toFixed(2))
    : 0;
  return data;
};

const getDepartmentPlacement = async () => {
  const [rows] = await pool.execute('SELECT * FROM vw_department_stats ORDER BY placement_percentage DESC');
  return rows;
};

const getSalaryDistribution = async () => {
  const [rows] = await pool.execute(`
    SELECT
      CASE
        WHEN offered_lpa < 5 THEN '<5 LPA'
        WHEN offered_lpa < 8 THEN '5-8 LPA'
        WHEN offered_lpa < 12 THEN '8-12 LPA'
        ELSE '12+ LPA'
      END AS bucket,
      COUNT(*) AS total
    FROM offers
    WHERE offer_status = 'accepted'
    GROUP BY bucket
    ORDER BY MIN(offered_lpa)
  `);
  return rows;
};

const getMonthlyHiring = async () => {
  const [rows] = await pool.execute(`
    SELECT DATE_FORMAT(offer_date, '%Y-%m') AS month, COUNT(*) AS offers
    FROM offers
    WHERE offer_status = 'accepted'
    GROUP BY DATE_FORMAT(offer_date, '%Y-%m')
    ORDER BY month
  `);
  return rows;
};

const getCompanyHiring = async () => {
  const [rows] = await pool.execute(`
    SELECT c.company_name, COUNT(o.offer_id) AS accepted_offers
    FROM companies c
    LEFT JOIN placement_drives pd ON pd.company_id = c.company_id
    LEFT JOIN applications a ON a.drive_id = pd.drive_id
    LEFT JOIN offers o ON o.application_id = a.application_id AND o.offer_status = 'accepted'
    GROUP BY c.company_name
    ORDER BY accepted_offers DESC
  `);
  return rows;
};

const getOfferAcceptance = async () => {
  const [rows] = await pool.execute('SELECT offer_status, COUNT(*) AS total FROM offers GROUP BY offer_status');
  return rows;
};

const getSkillDistribution = async () => {
  const [rows] = await pool.execute(`
    SELECT sk.skill_name, COUNT(ss.student_id) AS total_students
    FROM skills sk
    LEFT JOIN student_skills ss ON ss.skill_id = sk.skill_id
    GROUP BY sk.skill_name
    ORDER BY total_students DESC, sk.skill_name
  `);
  return rows;
};

const getDashboard = async () => ({
  overview: await getOverview(),
  departmentPlacement: await getDepartmentPlacement(),
  salaryDistribution: await getSalaryDistribution(),
  monthlyHiring: await getMonthlyHiring(),
  companyHiring: await getCompanyHiring(),
  offerAcceptance: await getOfferAcceptance(),
  skillDistribution: await getSkillDistribution(),
});

module.exports = {
  getDashboard,
  getOverview,
  getDepartmentPlacement,
  getSalaryDistribution,
  getMonthlyHiring,
  getCompanyHiring,
  getOfferAcceptance,
  getSkillDistribution,
};
