const { GoogleGenerativeAI } = require('@google/generative-ai');

// Your API key
const API_KEY = "AIzaSyAbmaqYwlSt0C_ZOeNqBrbF9hwZMwYsdlM";

async function testGemini() {
  try {
    console.log('🚀 Initializing Gemini...');
    
    // Initialize the Gemini API client
    const genAI = new GoogleGenerativeAI(API_KEY);
    
    // Use the exact model ID from the list of available models
    const model = genAI.getGenerativeModel({ 
      model: "gemini-2.0-flash-001",
      generationConfig: {
        maxOutputTokens: 100,
        temperature: 0.9,
      },
    });

    // Test prompt
    const prompt = "Hello! Can you say 'Hello from Gemini' in French and German?";
    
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
