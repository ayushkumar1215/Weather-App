#!/usr/bin/env node

const fs = require('fs');
const path = require('path');
const readline = require('readline');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

console.log('🌤️  Weather & News App Setup');
console.log('============================\n');

async function askQuestion(question) {
  return new Promise((resolve) => {
    rl.question(question, (answer) => {
      resolve(answer);
    });
  });
}

async function updateApiKey(filePath, placeholder, apiKey) {
  try {
    let content = fs.readFileSync(filePath, 'utf8');
    content = content.replace(placeholder, apiKey);
    fs.writeFileSync(filePath, content);
    console.log(`✅ Updated ${path.basename(filePath)}`);
  } catch (error) {
    console.error(`❌ Error updating ${filePath}:`, error.message);
  }
}

async function main() {
  console.log('This script will help you configure your API keys.\n');
  
  const openWeatherKey = await askQuestion('Enter your OpenWeatherMap API key: ');
  const newsApiKey = await askQuestion('Enter your NewsAPI key: ');
  
  if (openWeatherKey.trim()) {
    await updateApiKey(
      './src/services/weatherService.ts',
      'YOUR_OPENWEATHER_API_KEY',
      openWeatherKey.trim()
    );
  }
  
  if (newsApiKey.trim()) {
    await updateApiKey(
      './src/services/newsService.ts',
      'YOUR_NEWS_API_KEY',
      newsApiKey.trim()
    );
  }
  
  console.log('\n🎉 Setup complete!');
  console.log('\nNext steps:');
  console.log('1. Run: npm install');
  console.log('2. For iOS: cd ios && pod install && cd ..');
  console.log('3. Run: npm run android (or npm run ios)');
  console.log('\n📖 Check README.md for detailed instructions.');
  
  rl.close();
}

main().catch(console.error);
