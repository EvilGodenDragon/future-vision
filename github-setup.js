import https from 'https';
import { execSync } from 'child_process';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const REPO_NAME = '未来视界';
const REPO_DESCRIPTION = '一款优雅的PC端待办事项管理应用，支持任务管理、计划表单、日历热力图、番茄钟计时和数据分析';
const USERNAME = process.argv[2];
const TOKEN = process.argv[3];

if (!USERNAME || !TOKEN) {
  console.log('请提供 GitHub 用户名和 Token');
  console.log('使用方法: node github-setup.js <用户名> <Token>');
  process.exit(1);
}

function makeRequest(options, body = null) {
  return new Promise((resolve, reject) => {
    const req = https.request(options, (res) => {
      let data = '';
      res.on('data', (chunk) => data += chunk);
      res.on('end', () => {
        try {
          resolve({ status: res.statusCode, data: JSON.parse(data) });
        } catch {
          resolve({ status: res.statusCode, data });
        }
      });
    });
    req.on('error', reject);
    if (body) req.write(JSON.stringify(body));
    req.end();
  });
}

async function createRepo() {
  const options = {
    hostname: 'api.github.com',
    path: '/user/repos',
    method: 'POST',
    headers: {
      'User-Agent': 'Future-Vision-App',
      'Authorization': `token ${TOKEN}`,
      'Content-Type': 'application/json',
      'Accept': 'application/vnd.github.v3+json'
    }
  };

  const result = await makeRequest(options, {
    name: 'future-vision',
    description: REPO_DESCRIPTION,
    private: false,
    auto_init: false
  });

  if (result.status === 201) {
    console.log('✅ 仓库创建成功!');
    return result.data.clone_url;
  } else if (result.status === 422) {
    console.log('⚠️ 仓库已存在，将使用现有仓库');
    return `https://github.com/${USERNAME}/future-vision.git`;
  } else {
    console.error('❌ 创建仓库失败:', result.data);
    process.exit(1);
  }
}

function setupGit(repoUrl) {
  console.log('📁 初始化 Git 仓库...');

  try {
    execSync('git init', { cwd: __dirname, stdio: 'inherit' });
  } catch {
    console.log('Git 仓库已存在');
  }

  execSync('git config user.name "未来视界"', { cwd: __dirname });
  execSync('git config user.email "future-vision@app.local"', { cwd: __dirname });

  console.log('📝 添加所有文件...');
  execSync('git add .', { cwd: __dirname });
  execSync('git commit -m "Initial commit: 未来视界 v1.0.0\n\n- 任务管理 (CRUD)\n- 计划表单\n- 日历热力图\n- 番茄钟计时\n- 统计分析"', { cwd: __dirname });

  const remoteUrl = `https://${USERNAME}:${encodeURIComponent(TOKEN)}@github.com/${USERNAME}/future-vision.git`;

  console.log('🔗 添加远程仓库...');
  try {
    execSync('git remote remove origin', { cwd: __dirname });
  } catch {}
  execSync('git remote add origin "' + remoteUrl + '"', { cwd: __dirname });

  console.log('🚀 推送到 GitHub...');
  execSync('git branch -M main', { cwd: __dirname });
  execSync('git push -u origin main --force', { cwd: __dirname, encoding: 'utf-8' });

  console.log('\n✅ 完成! 仓库地址: https://github.com/' + USERNAME + '/future-vision');
}

async function main() {
  const repoUrl = await createRepo();
  setupGit(repoUrl);
}

main().catch(console.error);
