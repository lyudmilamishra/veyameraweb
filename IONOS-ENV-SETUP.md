# Setting Environment Variables in IONOS

## How to Set Environment Variables for Your Contact Form

Your contact form needs access to your database credentials. These should be set in IONOS as environment variables.

### Method 1: IONOS Control Panel (Recommended)

**Step 1: Access Your Hosting**
1. Log into [IONOS Control Panel](https://www.ionos.com/signin)
2. Go to **Hosting** → Your hosting plan
3. Click **Manage** or **Manage hosting**

**Step 2: Find PHP Settings**
Look for one of these sections:
- **PHP** or **PHP Settings**
- **Environment** or **Environment Variables**
- **Advanced Settings**

**Step 3: Set Environment Variables**

Add these variables with your actual values:

```
DB_HOST = db-123.mysql.ionos.com
DB_PORT = 3306
DB_USER = your-database-user
DB_PASSWORD = your-database-password
DB_NAME = your-database-name
CONTACT_NOTIFY_EMAIL = your-email@example.com
```

**Where to find these values:**
- Go to **Databases** → Your database
- Find: Host, User, Password, Database name
- Or click **phpMyAdmin** to see connection info

---

### Method 2: .htaccess File (Alternative)

If your hosting doesn't have environment variable settings, you can use a `.htaccess` file.

Create `.htaccess` in your `/public` directory:

```apache
<IfModule mod_env.c>
  SetEnv DB_HOST "db-123.mysql.ionos.com"
  SetEnv DB_PORT "3306"
  SetEnv DB_USER "your-database-user"
  SetEnv DB_PASSWORD "your-database-password"
  SetEnv DB_NAME "your-database-name"
  SetEnv CONTACT_NOTIFY_EMAIL "your-email@example.com"
</IfModule>
```

Then deploy this file with your website.

---

### Method 3: PHP Configuration File

Create a file `public/config.php`:

```php
<?php
// config.php - Database configuration
define('DB_HOST', 'db-123.mysql.ionos.com');
define('DB_PORT', 3306);
define('DB_USER', 'your-database-user');
define('DB_PASSWORD', 'your-database-password');
define('DB_NAME', 'your-database-name');
define('CONTACT_NOTIFY_EMAIL', 'your-email@example.com');
?>
```

Then modify `public/api/contact.php` to use it:
```php
require_once '../config.php';
$db_host = DB_HOST;
$db_port = DB_PORT;
// etc...
```

---

## After Setting Variables

1. ✅ Set all 5 environment variables in IONOS
2. ✅ Deploy your site: `npm run release`
3. ✅ Test the contact form

## Troubleshooting

**Still getting "Configuration error"?**
- Double-check all variable names are EXACTLY as shown above
- Verify values match your database credentials
- Try refreshing the page (browser cache)
- Check IONOS server logs for more details

**Don't know your database credentials?**
1. IONOS Control Panel → **Databases**
2. Click your database
3. Find "Connection" or "Information" section
4. Copy Host, User, Password, Database name
