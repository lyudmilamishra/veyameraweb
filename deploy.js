#!/usr/bin/env node

import { Client } from 'ssh2';
import fs from 'fs';
import path from 'path';
import { exec } from 'child_process';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Configuration - Update with your IONOS credentials
const config = {
  host: process.env.SFTP_HOST || 'your-server.ionos.com',
  port: process.env.SFTP_PORT || 22,
  username: process.env.SFTP_USER || 'your-username',
  password: process.env.SFTP_PASS || 'your-password',
  remotePath: '/httpdocs', // IONOS web root
  localPath: './dist',
};

console.log('🚀 Starting deployment pipeline...\n');

// Step 1: Build
console.log('📦 Building project...');
exec('npm run build', (error, stdout, stderr) => {
  if (error) {
    console.error('❌ Build failed:', error.message);
    process.exit(1);
  }
  console.log('✓ Build completed successfully\n');

  // Step 2: Deploy
  deployToIONOS();
});

function deployToIONOS() {
  console.log('📤 Connecting to IONOS SFTP...');

  const conn = new Client();

  conn.on('ready', () => {
    console.log('✓ Connected to SFTP\n');
    conn.sftp((err, sftp) => {
      if (err) {
        console.error('❌ SFTP error:', err.message);
        conn.end();
        process.exit(1);
      }

      uploadDirectory(sftp, config.localPath, config.remotePath, () => {
        console.log('\n✅ Deployment completed successfully!');
        conn.end();
      });
    });
  }).on('error', (err) => {
    console.error('❌ Connection error:', err.message);
    process.exit(1);
  }).connect({
    host: config.host,
    port: config.port,
    username: config.username,
    password: config.password,
  });
}

function uploadDirectory(sftp, localDir, remoteDir, callback) {
  fs.readdir(localDir, (err, files) => {
    if (err) {
      console.error('❌ Error reading directory:', err.message);
      return;
    }

    console.log(`📁 Uploading files from ${localDir} to ${remoteDir}/...`);

    let uploaded = 0;
    let total = files.length;

    if (total === 0) {
      callback();
      return;
    }

    files.forEach((file) => {
      const localPath = path.join(localDir, file);
      const remotePath = `${remoteDir}/${file}`;

      fs.stat(localPath, (err, stats) => {
        if (err) {
          console.error(`❌ Error stating ${file}:`, err.message);
          uploaded++;
          if (uploaded === total) callback();
          return;
        }

        if (stats.isDirectory()) {
          // Create remote directory and recurse
          sftp.mkdir(remotePath, true, (err) => {
            uploadDirectory(sftp, localPath, remotePath, () => {
              uploaded++;
              if (uploaded === total) callback();
            });
          });
        } else {
          // Upload file
          sftp.fastPut(localPath, remotePath, (err) => {
            if (err) {
              console.error(`❌ Error uploading ${file}:`, err.message);
            } else {
              console.log(`  ✓ ${file}`);
            }
            uploaded++;
            if (uploaded === total) callback();
          });
        }
      });
    });
  });
}
