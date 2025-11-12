// This script lists available models using a direct API call

// Your API key
const API_KEY = "AIzaSyAbmaqYwlSt0C_ZOeNqBrbF9hwZMwYsdlM";

async function listModels() {
  try {
    console.log('🔍 Fetching available models...');
    
    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models?key=${API_KEY}`,
      {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
        },
      }
    );
    
    if (!response.ok) {
      const error = await response.json();
      throw new Error(`API request failed with status ${response.status}: ${JSON.stringify(error)}`);
    }
    
    const data = await response.json();
    
    console.log('\n✨ Available Models:');
    if (data.models && data.models.length > 0) {
      data.models.forEach(model => {
        console.log(`- ${model.name} (${model.supportedGenerationMethods?.join(', ') || 'no generation methods'})`);
      });
    } else {
      console.log('No models found.');
    }
    
  } catch (error) {
    console.error('❌ Error listing models:');
    console.error(error);
    
    if (error.response) {
      console.error('Error response:', await error.response.json());
    }
    
    console.error('\n💡 Troubleshooting tips:');
    console.log('- Make sure your API key is correct and has the necessary permissions');
    console.log('- Check your internet connection');
    console.log('- Verify the Gemini API is enabled in your Google Cloud Console');
    console.log('- Make sure you have billing enabled for your Google Cloud project');
  }
}

// Run the function
listModels();
