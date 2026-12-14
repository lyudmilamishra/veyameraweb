# Contact Form Troubleshooting Guide

## For Local Development

### Issue: "Error: Unable to send. Please try again"

**Root Causes:**
1. PHP script can't connect to database
2. Database credentials not set locally
3. Contact form table doesn't exist
4. PHP errors (check error logs)

### How to Debug Locally

**Option 1: Use Browser Developer Tools**

1. Open **F12** (Developer Tools)
2. Go to **Network** tab
3. Submit the form
4. Click on the `contact.php` request
5. Check the **Response** tab
6. Look at the JSON response - it will show the actual error

**Option 2: Enable Debug Mode in Browser**

Add `?debug=true` to the form action temporarily:

```javascript
// In src/pages/contact.astro, modify the fetch call:
const response = await fetch('/api/contact.php?debug=true', {
  method: 'POST',
  body: formData,
});
```

Then check the browser console for detailed errors.

**Option 3: Check PHP Error Log**

The PHP script logs errors to: `/public/api/contact-errors.log`

After submitting the form, check that file for detailed error messages.

### Common Local Issues

**Problem: "Database connection failed: (HY000/2002): No such file or directory"**
- **Cause:** Database credentials not set locally
- **Solution:** You don't need a database for local testing. See "Local Testing Without Database" below.

**Problem: "Table 'database.contact_submissions' doesn't exist"**
- **Cause:** You haven't created the table yet
- **Solution:** Run the SQL script in IONOS phpMyAdmin first

**Problem: Emails not sending**
- **Cause:** Local PHP can't send emails
- **Solution:** This is normal locally. Check emails will work once deployed to IONOS.

### Local Testing Without Database

For local development, temporarily modify the PHP to not require a database:

1. Create `public/api/contact-local.php`:

```php
<?php
header('Content-Type: application/json');

// Just validate and return success for local testing
$data = $_POST;

$required_fields = ['name', 'email', 'interest', 'message'];
$errors = [];

foreach ($required_fields as $field) {
    if (empty($data[$field])) {
        $errors[] = "Field '$field' is required";
    }
}

if (!empty($data['email']) && !filter_var($data['email'], FILTER_VALIDATE_EMAIL)) {
    $errors[] = 'Invalid email format';
}

if (!empty($errors)) {
    http_response_code(400);
    echo json_encode(['errors' => $errors]);
    exit;
}

// Local test mode - just return success
http_response_code(200);
echo json_encode([
    'success' => true,
    'message' => 'Thank you! (Local test mode - no database)',
    'data' => $data
]);
?>
```

2. Modify `src/pages/contact.astro` temporarily:

```javascript
const response = await fetch('/api/contact-local.php', {
  method: 'POST',
  body: formData,
});
```

3. This lets you test the form logic without needing database credentials.

### What Errors Mean

| Error | Cause | Solution |
|-------|-------|----------|
| Configuration error | Missing DB_* environment variables | Set env vars in IONOS |
| Database connection failed | Wrong credentials | Verify database credentials |
| Table doesn't exist | SQL script not run | Run database-setup.sql |
| Unable to send | PHP catch block error | Check error log or use debug mode |
| Invalid email format | Email validation failed | Use valid email address |
| Field 'x' is required | Missing form field | Fill in all required fields |

### Once Deployed to IONOS

1. Set environment variables in IONOS control panel
2. Errors will log to `/public/api/contact-errors.log` on the server
3. Download log files via SFTP to see detailed errors
4. Check IONOS hosting control panel for server error logs

### Quick Checklist

- [ ] Clear browser cache (Ctrl+Shift+Delete)
- [ ] Check browser console (F12 → Console)
- [ ] Check Network tab for response
- [ ] Check /public/api/contact-errors.log
- [ ] Verify database credentials are correct
- [ ] Verify table was created in database
- [ ] Test locally first with contact-local.php
- [ ] Deploy to IONOS with npm run release
- [ ] Set environment variables in IONOS
- [ ] Test on live website
