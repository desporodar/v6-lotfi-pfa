// This script tests the Gemini API using fetch

// Your API key
const API_KEY = "AIzaSyDf8NUxJ0g3IUbpRnc1ECOj6ipeyuVczBQ";

// API endpoint
const API_URL = `https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent?key=${API_KEY}`;

async function testGemini() {
  try {
    console.log('🚀 Testing Gemini API with direct fetch...');
    
    const prompt = "Hello! Can you say 'Hello from Gemini' in French?";
    
    const requestBody = {
      contents: [{
        parts: [{
          text: prompt
        }]
      }]
    };
    
    console.log('📤 Sending request to Gemini API...');
    
    const response = await fetch(API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(requestBody)
    });
    
    if (!response.ok) {
      const error = await response.json();
      throw new Error(`API request failed with status ${response.status}: ${JSON.stringify(error)}`);
    }
    
    const data = await response.json();
    
    console.log('\n✨ Gemini Response:');
    console.log(JSON.stringify(data, null, 2));
    
    if (data.candidates && data.candidates[0]?.content?.parts) {
      console.log('\n📝 Response text:');
      console.log(data.candidates[0].content.parts[0].text);
    }
    
    console.log('\n✅ Test completed successfully!');
    
  } catch (error) {
    console.error('❌ Error testing Gemini API:');
    console.error(error);
    
    console.error('\n💡 Troubleshooting tips:');
    console.log('- Make sure your API key is correct and has the necessary permissions');
    console.log('- Check your internet connection');
    console.log('- Verify the Gemini API is enabled in your Google Cloud Console');
    console.log('- Check the Gemini API status page for any ongoing issues');
    console.log('- Make sure you have billing enabled for your Google Cloud project');
    
    process.exit(1);
  }
}

// Run the test
testGemini();
