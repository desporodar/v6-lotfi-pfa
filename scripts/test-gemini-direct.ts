import { GoogleGenerativeAI } from "@google/generative-ai";

// Your API key
const API_KEY = "AIzaSyDf8NUxJ0g3IUbpRnc1ECOj6ipeyuVczBQ";

// Initialize the Gemini API client
const genAI = new GoogleGenerativeAI(API_KEY);

async function testGemini() {
  try {
    console.log('🚀 Testing Gemini API connection...');
    
    // Get the generative model (use the correct model name)
    const model = genAI.getGenerativeModel({ model: "gemini-1.0-pro" });

    // Test prompt
    const prompt = "Hello, Gemini! This is a test from PFA. Please respond with a short greeting in French.";
    
    console.log('📤 Sending prompt to Gemini...');
    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();
    
    console.log('\n✨ Gemini Response:');
    console.log(text);
    console.log('\n✅ Gemini API test completed successfully!');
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
