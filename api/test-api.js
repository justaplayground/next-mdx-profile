const axios = require('axios');

const API_BASE = 'http://localhost:3001';

async function testAPI() {
  console.log('🧪 Testing API endpoints...\n');

  try {
    // Test health endpoint
    console.log('1. Testing health endpoint...');
    const health = await axios.get(`${API_BASE}/health`);
    console.log('✅ Health check:', health.data);

    // Test content endpoints
    console.log('\n2. Testing content endpoints...');
    const allContent = await axios.get(`${API_BASE}/api/content`);
    console.log('✅ All content:', allContent.data);

    const latestContent = await axios.get(`${API_BASE}/api/content/latest`);
    console.log('✅ Latest content:', latestContent.data);

    // Test activity endpoint
    console.log('\n3. Testing activity endpoint...');
    const activity = await axios.get(`${API_BASE}/api/activity`);
    console.log('✅ Activity:', activity.data);

    // Test creating a view
    console.log('\n4. Testing view creation...');
    const viewResponse = await axios.post(`${API_BASE}/api/views/test-page`, {
      contentType: 'PAGE',
      contentTitle: 'Test Page',
    });
    console.log('✅ View created:', viewResponse.data);

    // Test creating a share
    console.log('\n5. Testing share creation...');
    const shareResponse = await axios.post(`${API_BASE}/api/shares/test-page`, {
      contentType: 'PAGE',
      contentTitle: 'Test Page',
      type: 'OTHERS',
    });
    console.log('✅ Share created:', shareResponse.data);

    // Test creating a reaction
    console.log('\n6. Testing reaction creation...');
    const reactionResponse = await axios.post(
      `${API_BASE}/api/reactions/test-page`,
      {
        contentType: 'PAGE',
        contentTitle: 'Test Page',
        type: 'CLAPPING',
        count: 1,
      }
    );
    console.log('✅ Reaction created:', reactionResponse.data);

    // Test getting specific content metadata
    console.log('\n7. Testing specific content metadata...');
    const contentMeta = await axios.get(`${API_BASE}/api/content/test-page`);
    console.log('✅ Content metadata:', contentMeta.data);

    console.log('\n🎉 All tests passed!');
  } catch (error) {
    console.error('❌ Test failed:', error.response?.data || error.message);
  }
}

// Run tests if this file is executed directly
if (require.main === module) {
  testAPI();
}

module.exports = { testAPI };
