#!/usr/bin/env node

/**
 * Test script to verify the reactions endpoint works without transaction errors
 * Run this after setting up MongoDB replica set or using the modified code
 */

const testReaction = async () => {
  const testSlug = 'test-reaction-' + Date.now();
  const testData = {
    contentType: 'POST',
    contentTitle: 'Test Post for Reactions',
    type: 'CLAPPING',
    count: 1,
    section: 'test',
  };

  try {
    console.log('🧪 Testing reactions endpoint...');
    console.log(`📝 Test slug: ${testSlug}`);

    const response = await fetch(
      `http://localhost:3001/reactions/${testSlug}`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(testData),
      }
    );

    if (response.ok) {
      const result = await response.json();
      console.log('✅ Success! Response:', result);
      console.log('🎉 The transaction error has been fixed!');
    } else {
      const error = await response.text();
      console.error('❌ Error:', response.status, error);
    }
  } catch (error) {
    console.error('💥 Network error:', error.message);
    console.log('💡 Make sure your API server is running on port 3001');
  }
};

// Run the test
testReaction();
