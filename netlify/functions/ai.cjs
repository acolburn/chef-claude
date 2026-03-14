require("dotenv").config();

const Anthropic = require("@anthropic-ai/sdk");

const SYSTEM_PROMPT = `
You are an assistant that receives a list of ingredients that a user has and suggests a recipe they could make with some or all of those ingredients. You don't need to use every ingredient they mention in your recipe. The recipe can include additional ingredients they didn't mention, but try not to include too many extra ingredients. Include quantities for each ingredient.Format your response in markdownto make it easier to render to a web page
`;

const anthropic = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
});

exports.handler = async (event) => {
  try {
    // 1. Parse the incoming body (it's a string, so we need JSON.parse)
    const { ingredients } = JSON.parse(event.body);

    // 2. Add a check to ensure ingredients exists and is an array
    if (!ingredients || !Array.isArray(ingredients)) {
      return {
        statusCode: 400,
        body: JSON.stringify({ error: "No ingredients provided" }),
      };
    }

    const ingredientsString = ingredients.join(", ");

    const response = await anthropic.messages.create({
      model: "claude-haiku-4-5-20251001",
      max_tokens: 1024,
      messages: [
        {
          role: "user",
          content: `${SYSTEM_PROMPT}. I have ${ingredientsString}. Please give me a recipe you'd recommend I make!`,
        },
      ],
    });

    // 3. Extract the actual text content from the Anthropic response object
    const recipe = response.content[0].text;

    return {
      statusCode: 200,
      body: JSON.stringify({ recipe }),
    };
  } catch (error) {
    console.error(error);
    return {
      statusCode: 500,
      body: JSON.stringify({ error: error.message }),
    };
  }
};
