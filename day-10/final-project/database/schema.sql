CREATE DATABASE IF NOT EXISTS facility_management;
USE facility_management;

CREATE TABLE IF NOT EXISTS facilities (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(120) NOT NULL,
  location VARCHAR(180) NOT NULL,
  facility_type VARCHAR(60) NOT NULL,
  status ENUM('Active','Inactive','Under Maintenance') NOT NULL DEFAULT 'Active',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS inspections (
  id INT AUTO_INCREMENT PRIMARY KEY,
  facility_id INT NOT NULL,
  inspection_date DATE NOT NULL,
  cleanliness_score TINYINT UNSIGNED NOT NULL,
  remarks VARCHAR(500) DEFAULT '',
  status ENUM('Pending','Passed','Needs Attention') NOT NULL DEFAULT 'Pending',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_inspections_facility FOREIGN KEY (facility_id) REFERENCES facilities(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS complaints (
  id INT AUTO_INCREMENT PRIMARY KEY,
  facility_id INT NOT NULL,
  complaint_title VARCHAR(150) NOT NULL,
  description VARCHAR(700) DEFAULT '',
  status ENUM('Open','In Progress','Resolved') NOT NULL DEFAULT 'Open',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_complaints_facility FOREIGN KEY (facility_id) REFERENCES facilities(id) ON DELETE CASCADE
);

INSERT INTO facilities (name, location, facility_type, status)
SELECT 'Central Office', 'Akola', 'Office', 'Active'
WHERE NOT EXISTS (SELECT 1 FROM facilities);
INSERT INTO facilities (name, location, facility_type, status)
SELECT 'Training Centre', 'Amravati', 'Education', 'Active'
WHERE NOT EXISTS (SELECT 1 FROM facilities WHERE name='Training Centre');
INSERT INTO inspections (facility_id, inspection_date, cleanliness_score, remarks, status)
SELECT id, CURDATE(), 86, 'Routine inspection completed', 'Passed'
FROM facilities WHERE name='Central Office'
AND NOT EXISTS (SELECT 1 FROM inspections);
INSERT INTO complaints (facility_id, complaint_title, description, status)
SELECT id, 'Water dispenser maintenance', 'Water dispenser requires routine maintenance.', 'Open'
FROM facilities WHERE name='Central Office'
AND NOT EXISTS (SELECT 1 FROM complaints);
