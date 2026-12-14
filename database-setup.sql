-- Create contact_submissions table in your IONOS database
-- Run this SQL query in your IONOS database admin panel

CREATE TABLE IF NOT EXISTS contact_submissions (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255) NOT NULL,
  organization VARCHAR(255),
  interest VARCHAR(255) NOT NULL,
  message TEXT NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  read_status BOOLEAN DEFAULT FALSE,
  INDEX idx_email (email),
  INDEX idx_created_at (created_at)
);

-- Optional: Create an index for faster queries
CREATE INDEX idx_unread ON contact_submissions(read_status, created_at);
