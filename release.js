#!/usr/bin/env node

const fs = require('fs');
const path = require('path');
const { exec, execSync } = require('child_process');
const readline = require('readline');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

function getLatestTag() {
  try {
    const tag = execSync('git describe --tags --abbrev=0', { encoding: 'utf-8' }).trim();
    return tag;
  } catch {
    return 'v0.0.0';
  }
}

function getNextVersion(currentTag, type) {
  const match = currentTag.match(/v(\d+)\.(\d+)\.(\d+)/);
  if (!match) return 'v1.0.0';

  let [, major, minor, patch] = match;
  major = parseInt(major);
  minor = parseInt(minor);
  patch = parseInt(patch);

  switch (type) {
    case 'major':
      major++;
      minor = 0;
      patch = 0;
      break;
    case 'minor':
      minor++;
      patch = 0;
      break;
    case 'patch':
    default:
      patch++;
  }

  return `v${major}.${minor}.${patch}`;
}

function checkGitStatus() {
  try {
    const status = execSync('git status --porcelain', { encoding: 'utf-8' }).trim();
    if (status) {
      console.error('❌ Error: Uncommitted changes found. Please commit or stash changes first.');
      console.error('\nUncommitted changes:');
      console.error(status);
      process.exit(1);
    }
  } catch (error) {
    console.error('❌ Git error:', error.message);
    process.exit(1);
  }
}

function createAndPushTag(version, description) {
  try {
    console.log(`\n📌 Creating git tag ${version}...`);

    execSync(`git tag -a ${version} -m "${description}"`, { stdio: 'inherit' });
    console.log('✓ Tag created locally');

    console.log(`📤 Pushing tag to GitHub...`);
    execSync(`git push origin ${version}`, { stdio: 'inherit' });
    console.log('✓ Tag pushed to GitHub');

    return true;
  } catch (error) {
    console.error('❌ Error creating/pushing tag:', error.message);
    return false;
  }
}

function runDeployment() {
  return new Promise((resolve) => {
    console.log('\n🚀 Starting deployment...\n');

    const deploy = exec('node deploy.js');

    deploy.stdout.on('data', (data) => {
      process.stdout.write(data);
    });

    deploy.stderr.on('data', (data) => {
      process.stderr.write(data);
    });

    deploy.on('close', (code) => {
      if (code === 0) {
        console.log('\n✅ Release complete! Version is now live in production.');
        resolve(true);
      } else {
        console.error('\n❌ Deployment failed.');
        resolve(false);
      }
    });
  });
}

async function main() {
  console.log('🔖 Veyamera Advisory - Production Release Pipeline\n');
  console.log('='.repeat(50));

  // Check git status
  checkGitStatus();

  // Get current version
  const latestTag = getLatestTag();
  console.log(`\n📍 Current version: ${latestTag}`);

  // Suggest next versions
  const patchVersion = getNextVersion(latestTag, 'patch');
  const minorVersion = getNextVersion(latestTag, 'minor');
  const majorVersion = getNextVersion(latestTag, 'major');

  console.log('\nSelect version bump:');
  console.log(`  [1] Patch: ${patchVersion} (bug fixes, small improvements)`);
  console.log(`  [2] Minor: ${minorVersion} (new features, non-breaking)`);
  console.log(`  [3] Major: ${majorVersion} (breaking changes)`);
  console.log(`  [4] Custom version`);

  rl.question('\nChoice (1-4): ', (choice) => {
    let newVersion;

    switch (choice) {
      case '1':
        newVersion = patchVersion;
        break;
      case '2':
        newVersion = minorVersion;
        break;
      case '3':
        newVersion = majorVersion;
        break;
      case '4':
        rl.question('Enter custom version (e.g., v1.2.3): ', (custom) => {
          newVersion = custom.startsWith('v') ? custom : `v${custom}`;
          proceedWithRelease(newVersion);
        });
        return;
      default:
        console.error('❌ Invalid choice');
        rl.close();
        process.exit(1);
    }

    proceedWithRelease(newVersion);
  });

  async function proceedWithRelease(newVersion) {
    rl.question(`\nEnter release description (e.g., "Header layout improvements"): `, async (description) => {
      rl.close();

      if (!description) {
        console.error('❌ Description is required');
        process.exit(1);
      }

      const fullMessage = `Release ${newVersion}: ${description}`;

      // Create and push tag
      const tagSuccess = createAndPushTag(newVersion, fullMessage);

      if (!tagSuccess) {
        process.exit(1);
      }

      // Run deployment
      const deploySuccess = await runDeployment();

      if (deploySuccess) {
        console.log(`\n🎉 Successfully released ${newVersion} to production!`);
        console.log(`📝 To view the tag: https://github.com/lyudmilamishra/veyameraweb/releases/tag/${newVersion}`);
      }

      process.exit(deploySuccess ? 0 : 1);
    });
  }
}

main().catch((err) => {
  console.error('❌ Error:', err.message);
  process.exit(1);
});
