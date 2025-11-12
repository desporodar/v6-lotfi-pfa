import { GoogleGenerativeAI } from "@google/generative-ai";

// Load environment variables from .env.local
require('dotenv').config({ path: '.env.local' });

// Get API key from environment variables
const apiKey = process.env.GOOGLE_GEMINI_API_KEY;

if (!apiKey) {
  console.error('Error: GOOGLE_GEMINI_API_KEY environment variable is not set');
  console.log('Please create a .env.local file in your project root with:');
  console.log('GOOGLE_GEMINI_API_KEY=your_api_key_here');
  process.exit(1);
}

// Initialize the Gemini API client
const genAI = new GoogleGenerativeAI(apiKey);

async function testGemini() {
  try {
    console.log('Testing Gemini API connection...');
    
    // Get the generative model
    const model = genAI.getGenerativeModel({ model: "gemini-pro" });

    // Test prompt
    const prompt = "Hello, Gemini! This is a test. Please respond with a short greeting.";
    
    console.log('Sending prompt to Gemini...');
    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();
    
    console.log('\n--- Gemini Response ---');
    console.log(text);
    console.log('--- End of Response ---\n');
    
    console.log('✅ Gemini API test completed successfully!');
  } catch (error) {
    console.error('❌ Error testing Gemini API:');
    if (error instanceof Error) {
      console.error(error.message);
      if (error.stack) {
        console.error(error.stack);
      }
    } else {
      console.error(error);
    }
    process.exit(1);
  }
}

// Run the test
testGemini();
