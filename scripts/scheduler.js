const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

const PROJECT_ROOT = path.resolve(__dirname, '..');
const SCHEDULE_PATH = path.join(__dirname, 'commit_schedule.json');

const args = process.argv.slice(2);
const dryRun = args.includes('--dry-run');
const force = args.includes('--force');

// Parse --days <number>
let customDays = null;
const daysIdx = args.findIndex(arg => arg === '--days' || arg.startsWith('--days='));
if (daysIdx !== -1) {
  if (args[daysIdx].includes('=')) {
    customDays = parseFloat(args[daysIdx].split('=')[1]);
  } else if (daysIdx + 1 < args.length) {
    customDays = parseFloat(args[daysIdx + 1]);
  }
}

function runCommand(command, cwd = PROJECT_ROOT) {
  console.log(`> Executing: ${command}`);
  if (dryRun) {
    return;
  }
  try {
    const output = execSync(command, { cwd, encoding: 'utf-8', stdio: 'inherit' });
    return output;
  } catch (error) {
    console.error(`Error executing command: ${command}`);
    console.error(error.message);
    process.exit(1);
  }
}

// 1. Load schedule
if (!fs.existsSync(SCHEDULE_PATH)) {
  console.error(`Schedule file not found at ${SCHEDULE_PATH}`);
  process.exit(1);
}

const schedule = JSON.parse(fs.readFileSync(SCHEDULE_PATH, 'utf-8'));

// Determine days spacing: custom parameter from command line, config file, or default of 3
const nextStep = schedule.steps.find(step => step.status === 'pending');
let daysSpacing = 3; // default fallback

if (schedule.days_spacing !== undefined) {
  daysSpacing = schedule.days_spacing;
}
if (nextStep && nextStep.days_spacing !== undefined) {
  daysSpacing = nextStep.days_spacing;
}
if (customDays !== null && !isNaN(customDays)) {
  daysSpacing = customDays;
}

// Check time since last completed commit to stretch commits over 2 weeks (once every X days)
const completedSteps = schedule.steps.filter(step => step.status === 'completed' && step.committed_at);
if (completedSteps.length > 0) {
  completedSteps.sort((a, b) => new Date(b.committed_at) - new Date(a.committed_at));
  const lastCommitTime = new Date(completedSteps[0].committed_at).getTime();
  const timeSinceLastCommit = Date.now() - lastCommitTime;
  const SPACING_MS = daysSpacing * 24 * 60 * 60 * 1000;

  if (timeSinceLastCommit < SPACING_MS) {
    if (force) {
      console.log(`[Spacing Check] Last commit was on: ${completedSteps[0].committed_at}. Bypassing spacing check due to --force flag.`);
    } else {
      const hoursRemaining = ((SPACING_MS - timeSinceLastCommit) / (1000 * 60 * 60)).toFixed(1);
      console.log(`[Spacing Check] Last commit was on: ${completedSteps[0].committed_at}`);
      console.log(`[Spacing Check] Spacing commits by ${daysSpacing} days. Skipping. (${hoursRemaining} hours remaining).`);
      process.exit(0);
    }
  }
}

// nextStep is already declared above

if (!nextStep) {
  console.log('All scheduled commits are already completed!');
  process.exit(0);
}

console.log(`Processing Step ${nextStep.step_number}: ${nextStep.feature_name}`);
console.log(`Commit Message: ${nextStep.commit_message}`);

// Filter files that actually exist (to avoid git add errors)
const filesToStage = nextStep.files.filter(file => {
  const filePath = path.join(PROJECT_ROOT, file);
  const exists = fs.existsSync(filePath);
  if (!exists) {
    console.warn(`[Warning] File does not exist, skipping: ${file}`);
  }
  return exists;
});

if (filesToStage.length === 0) {
  console.log('No files found to stage for this step.');
  process.exit(0);
}

// 2. Stage files
filesToStage.forEach(file => {
  runCommand(`git add "${file}"`);
});

// 3. Commit files
runCommand(`git commit -m "${nextStep.commit_message.replace(/"/g, '\\"')}"`);

// 4. Push if remote configured
let hasRemote = false;
try {
  const remotes = execSync('git remote', { cwd: PROJECT_ROOT, encoding: 'utf-8' });
  if (remotes.includes('origin')) {
    hasRemote = true;
  }
} catch (e) {
  console.warn('Could not verify git remotes:', e.message);
}

if (hasRemote) {
  let currentBranch = 'main';
  try {
    currentBranch = execSync('git branch --show-current', { cwd: PROJECT_ROOT, encoding: 'utf-8' }).trim();
  } catch (e) {}
  
  if (!currentBranch) {
    currentBranch = 'main';
  }
  
  console.log(`Pushing to remote repository on branch ${currentBranch}...`);
  runCommand(`git push -u origin ${currentBranch}`);
} else {
  console.log('No git remote "origin" configured. Commit was made locally, but not pushed.');
}

// 5. Update status
if (!dryRun) {
  nextStep.status = 'completed';
  nextStep.committed_at = new Date().toISOString();
  fs.writeFileSync(SCHEDULE_PATH, JSON.stringify(schedule, null, 2), 'utf-8');
  console.log(`Successfully completed and recorded Step ${nextStep.step_number}!`);
} else {
  console.log(`[DRY RUN] Would update step ${nextStep.step_number} to completed.`);
}
