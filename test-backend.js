// Quick Backend Health Check Script
// Run: node test-backend.js

const endpoints = [
  { name: 'Health Check', url: 'http://localhost:5000/api/health', method: 'GET' },
  { name: 'Services', url: 'http://localhost:5000/api/services', method: 'GET' },
  { name: 'Packages', url: 'http://localhost:5000/api/packages', method: 'GET' },
];

async function checkBackend() {
  console.log('🔍 Checking Backend Endpoints...\n');
  console.log('='.repeat(50));
  
  let successCount = 0;
  let failCount = 0;

  for (const endpoint of endpoints) {
    try {
      const startTime = Date.now();
      const response = await fetch(endpoint.url, {
        method: endpoint.method,
        headers: {
          'Content-Type': 'application/json',
        },
      });
      const responseTime = Date.now() - startTime;
      const data = await response.json();

      if (response.ok) {
        console.log(`✅ ${endpoint.name}`);
        console.log(`   URL: ${endpoint.url}`);
        console.log(`   Status: ${response.status} ${response.statusText}`);
        console.log(`   Response Time: ${responseTime}ms`);
        console.log(`   Data:`, JSON.stringify(data).substring(0, 100) + '...');
        successCount++;
      } else {
        console.log(`⚠️  ${endpoint.name}`);
        console.log(`   URL: ${endpoint.url}`);
        console.log(`   Status: ${response.status} ${response.statusText}`);
        console.log(`   Error:`, data.message || 'Unknown error');
        failCount++;
      }
    } catch (error) {
      console.log(`❌ ${endpoint.name}`);
      console.log(`   URL: ${endpoint.url}`);
      console.log(`   Error: ${error.message}`);
      console.log(`   Hint: Is the backend server running?`);
      failCount++;
    }
    console.log('');
  }

  console.log('='.repeat(50));
  console.log(`\n📊 Summary:`);
  console.log(`   ✅ Successful: ${successCount}`);
  console.log(`   ❌ Failed: ${failCount}`);
  
  if (failCount > 0) {
    console.log(`\n💡 Tips:`);
    console.log(`   1. Make sure backend server is running`);
    console.log(`   2. Check if backend is on port 5000`);
    console.log(`   3. Verify CORS is configured`);
    console.log(`   4. Check backend terminal for errors`);
  } else {
    console.log(`\n🎉 All endpoints are working!`);
  }
}

// Run the check
checkBackend().catch(console.error);



