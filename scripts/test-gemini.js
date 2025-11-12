// @ts-nocheck
const { GoogleGenerativeAI } = require('@google/generative-ai');

// Load environment variables from .env.local
require('dotenv').config({ path: '.env.local' });

// Get API key from environment variables
const apiKey = process.env.GOOGLE_GEMINI_API_KEY;

if (!apiKey) {
  console.error('Error: GOOGLE_GEMINI_API_KEY environment variable is not set');
  process.exit(1);
}

async function testGemini() {
  try {
    console.log('🚀 Initializing Gemini...');
    
    // Initialize the Gemini API client
    const genAI = new GoogleGenerativeAI(apiKey);
    
    // Get the generative model
    const model = genAI.getGenerativeModel({ 
      model: "gemini-1.5-flash",
      generationConfig: {
        maxOutputTokens: 100,
      },
    });

    // Test prompt
    const prompt = "Hello! Can you say 'Hello from Gemini' in French?";
    
    console.log('📤 Sending prompt to Gemini...');
    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();
    
    console.log('\n✨ Gemini Response:');
    console.log(text);
    console.log('\n✅ Test completed successfully!');
    
  } catch (error) {
    console.error('❌ Error testing Gemini API:');
    console.error(error);
    
    if (error.response) {
      console.error('Error response:', error.response);
    }
    
    console.error('\n💡 Troubleshooting tips:');
    console.log('- Make sure your API key is correct and has the necessary permissions');
    console.log('- Check your internet connection');
    console.log('- Verify the Gemini API is enabled in your Google Cloud Console');
    console.log('- Make sure you have billing enabled for your Google Cloud project');
  }
}

// Run the test
testGemini();
