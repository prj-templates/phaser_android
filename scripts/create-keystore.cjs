#!/usr/bin/env node

/**
 * 创建 Android 签名密钥
 */

const { execSync } = require('child_process');
const path = require('path');
const fs = require('fs');

const CONFIG = {
  keystore: path.join(__dirname, '..', 'my-release-key.keystore'),
  alias: 'my-key-alias',
  password: 'android123',
  keyPassword: 'android123',
  validity: '10000', // 天数
  dname: 'CN=GemCrush, OU=Dev, O=MyCompany, L=City, ST=State, C=CN'
};

function createKeystore() {
  console.log('🔑 创建签名密钥...\n');
  
  if (fs.existsSync(CONFIG.keystore)) {
    console.log('⚠️  密钥文件已存在，是否覆盖？(y/N)');
    // 直接跳过，不覆盖
    console.log('使用现有密钥文件');
    return;
  }
  
  const keytoolCmd = `keytool -genkeypair ` +
    `-keystore "${CONFIG.keystore}" ` +
    `-alias ${CONFIG.alias} ` +
    `-keyalg RSA ` +
    `-keysize 2048 ` +
    `-validity ${CONFIG.validity} ` +
    `-storepass ${CONFIG.password} ` +
    `-keypass ${CONFIG.keyPassword} ` +
    `-dname "${CONFIG.dname}"`;
  
  try {
    console.log('执行命令:');
    console.log(keytoolCmd);
    console.log();
    
    execSync(keytoolCmd, { stdio: 'inherit' });
    
    console.log('\n✅ 密钥创建成功!');
    console.log(`📁 密钥位置: ${CONFIG.keystore}`);
    console.log(`🔑 别名: ${CONFIG.alias}`);
    console.log(`🔒 密码: ${CONFIG.password}`);
    console.log('\n⚠️  请妥善保管密钥文件和密码！');
    
  } catch (error) {
    console.error('❌ 密钥创建失败:', error.message);
    console.error('\n请确保已安装 Java JDK 并且 keytool 在 PATH 中');
    process.exit(1);
  }
}

if (require.main === module) {
  createKeystore();
}

module.exports = { createKeystore, CONFIG };

