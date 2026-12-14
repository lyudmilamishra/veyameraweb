# Contact Form Database Integration - Setup Guide

## Overview
This sets up contact form submissions to be stored directly in your IONOS database with email notifications.

## Setup Instructions

### 1. Find Your IONOS Database Credentials

1. Log into IONOS Control Panel
2. Go to **Databases** or **MySQL Databases**
3. Click on your database
4. Find and copy:
   - **Host** (usually something like `db-123.mysql.ionos.com`)
   - **Port** (usually 3306)
   - **Database Name**
   - **User** (database username)
   - **Password**

### 2. Create the Database Table

1. In IONOS Control Panel, go to **Databases** → your database
2. Click **phpMyAdmin** (or similar database admin tool)
3. Open the **SQL** tab
4. Copy and run the SQL from `database-setup.sql`:
   ```sql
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
   ```

### 3. Update Your .env File

Copy your database credentials to `.env`:

```
SFTP_HOST=your-server.ionos.com
SFTP_PORT=22
SFTP_USER=your-sftp-username
SFTP_PASS=your-sftp-password

# IONOS Database Configuration
DB_HOST=db-123.mysql.ionos.com
DB_PORT=3306
DB_USER=your-database-user
DB_PASSWORD=your-database-password
DB_NAME=your-database-name

# Email to receive notifications
CONTACT_NOTIFY_EMAIL=your-email@example.com
```

### 4. Test Locally

```bash
npm run build
npm run preview
```

Visit `http://localhost:3000/contact` and test the form.

### 5. Deploy

```bash
npm run release
```

This will build, create a git tag, and deploy to your IONOS hosting.

## How It Works

**Form Submission Flow:**
1. User fills out form on `/contact`
2. Form data POSTs to `/api/contact.php`
3. PHP validates the data
4. Data is inserted into `contact_submissions` table
5. Notification email sent to `CONTACT_NOTIFY_EMAIL`
6. User receives confirmation email
7. User sees success message

## Security Features

✅ **SQL Injection Protection**: Uses prepared statements
✅ **Spam Protection**: Honeypot field checks
✅ **Input Validation**: Email format validation
✅ **Email Validation**: FILTER_VALIDATE_EMAIL
✅ **Data Sanitization**: htmlspecialchars() on output

## Accessing Submissions

To view submitted inquiries:

1. Log into IONOS Control Panel
2. Go to **Databases** → your database
3. Open **phpMyAdmin**
4. Navigate to `contact_submissions` table
5. View all submissions with dates

## Troubleshooting

**Form not working?**
- Check `.env` has correct DB_* variables
- Verify table was created in database
- Check CONTACT_NOTIFY_EMAIL is set
- Look for PHP errors in IONOS error logs

**Not receiving emails?**
- Verify CONTACT_NOTIFY_EMAIL is correct
- Check spam/junk folder
- IONOS may have mail server restrictions - check hosting documentation

**Database connection errors?**
- Verify credentials in `.env`
- Check database host is correct
- Confirm database user has proper permissions
- Try connecting via phpMyAdmin to test credentials

## Optional: Create an Admin Dashboard

To view submissions, you can create an admin page. Contact your developer for a secure admin dashboard.

## Privacy Compliance

- Submissions are stored only for responding to inquiries
- Update your Privacy Policy to mention contact form data storage
- Consider implementing data retention policies (auto-delete after 90 days)

## Support

For IONOS-specific issues:
- Hosting: support.ionos.com
- Database help: ionos.com/help/databases
