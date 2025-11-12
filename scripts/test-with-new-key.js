const { GoogleGenerativeAI } = require('@google/generative-ai');

// Your new API key
const API_KEY = "AIzaSyAbmaqYwlSt0C_ZOeNqBrbF9hwZMwYsdlM";

async function testGemini() {
  try {
    console.log('🚀 Initializing Gemini with new API key...');
    
    // Initialize the Gemini API client
    const genAI = new GoogleGenerativeAI(API_KEY);
    
    // List available models to see what's accessible
    console.log('🔍 Listing available models...');
    const modelList = await genAI.listModels();
    console.log('\n✨ Available Models:');
    modelList.response.models.forEach(model => {
      console.log(`- ${model.name} (${model.supportedGenerationMethods?.join(', ') || 'no generation methods'})`);
    });
    
    // Try to use a model if available
    const availableModels = modelList.response.models
      .filter(m => m.supportedGenerationMethods?.includes('generateContent'));
      
    if (availableModels.length > 0) {
      const modelName = availableModels[0].name.split('/').pop();
      console.log(`\n🔧 Testing with model: ${modelName}`);
      
      const model = genAI.getGenerativeModel({ 
        model: modelName,
        generationConfig: {
          maxOutputTokens: 100,
        },
      });
      
      const prompt = "Hello! Can you say 'Hello from Gemini' in French?";
      console.log('📤 Sending prompt to Gemini...');
      
      const result = await model.generateContent(prompt);
      const response = await result.response;
      const text = response.text();
      
      console.log('\n✨ Gemini Response:');
      console.log(text);
    } else {
      console.log('\n❌ No models found that support generateContent');
      console.log('\n💡 Troubleshooting tips:');
      console.log('- Make sure your API key has the necessary permissions');
      console.log('- Check if the Gemini API is enabled in your Google Cloud Console');
      console.log('- Ensure billing is set up for your Google Cloud project');
    }
    
    console.log('\n✅ Test completed!');
    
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
    console.log('- Check the API key restrictions in Google Cloud Console');
  }
}

// Run the test
testGemini();
