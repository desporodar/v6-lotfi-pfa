// @ts-nocheck
import { GoogleGenerativeAI } from "@google/generative-ai";

// Your API key
const API_KEY = "AIzaSyDf8NUxJ0g3IUbpRnc1ECOj6ipeyuVczBQ";

async function testGemini() {
  try {
    console.log('🚀 Initializing Gemini...');
    
    // Initialize the Gemini API client
    const genAI = new GoogleGenerativeAI(API_KEY);
    
    // Get the generative model
    const model = genAI.getGenerativeModel({ 
      model: "gemini-pro",
      generationConfig: {
        maxOutputTokens: 100,
      },
    });

    // Simple test prompt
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
    
    // More detailed error information
    if (error.response) {
      console.error('Error response:', error.response);
    } else if (error.request) {
      console.error('No response received:', error.request);
    } else {
      console.error('Error details:', error.message);
    }
    
    console.error('\n💡 Troubleshooting tips:');
    console.log('- Make sure your API key is correct and has the necessary permissions');
    console.log('- Check your internet connection');
    console.log('- Verify the Gemini API is enabled in your Google Cloud Console');
    console.log('- Check the Gemini API status page for any ongoing issues');
    
    process.exit(1);
  }
}

// Run the test
testGemini();
