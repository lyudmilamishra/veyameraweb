#!/usr/bin/env node

import { Client } from 'ssh2';
import dotenv from 'dotenv';

dotenv.config();

const config = {
  host: process.env.SFTP_HOST,
  port: parseInt(process.env.SFTP_PORT) || 22,
  username: process.env.SFTP_USER,
  password: process.env.SFTP_PASS,
};

console.log('🔍 Testing SFTP Connection...\n');
console.log('Configuration:');
console.log(`  Host: ${config.host}`);
console.log(`  Port: ${config.port}`);
console.log(`  User: ${config.username}`);
console.log(`  Password: [${config.password ? '✓ set' : '✗ missing'}]\n`);

// Validate config
if (!config.host || !config.username || !config.password) {
  console.error('❌ Missing SFTP credentials in .env file');
  console.error('Please check: SFTP_HOST, SFTP_USER, SFTP_PASS');
  process.exit(1);
}

const conn = new Client();

conn.on('ready', () => {
  console.log('✅ Connection successful!\n');

  conn.sftp((err, sftp) => {
    if (err) {
      console.error('❌ SFTP subsystem error:', err.message);
      conn.end();
      process.exit(1);
    }

    console.log('✅ SFTP subsystem ready\n');

    // List root directory
    sftp.readdir('/', (err, list) => {
      if (err) {
        console.error('❌ Error listing directory:', err.message);
        conn.end();
        process.exit(1);
      }

      console.log('📁 Root directory contents:');
      list.slice(0, 10).forEach(item => {
        const type = item.longname.startsWith('d') ? '📂' : '📄';
        console.log(`  ${type} ${item.filename}`);
      });
      if (list.length > 10) {
        console.log(`  ... and ${list.length - 10} more items`);
      }

      console.log('\n✅ All checks passed! You can deploy safely.');
      conn.end();
    });
  });
}).on('error', (err) => {
  console.error('❌ Connection failed:', err.message);
  console.error('\nCommon issues:');
  console.error('  - Wrong host: Check IONOS Control Panel → Hosting → SFTP');
  console.error('  - Wrong credentials: Verify username and password');
  console.error('  - Port blocked: Try port 22 (standard SSH)');
  process.exit(1);
}).on('close', () => {
  console.log('\n📌 Connection closed.');
}).connect(config);

// Timeout after 10 seconds
setTimeout(() => {
  console.error('\n❌ Connection timeout (10s). Check your host and network.');
  conn.end();
  process.exit(1);
}, 10000);
