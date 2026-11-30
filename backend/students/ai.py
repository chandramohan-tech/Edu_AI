
import os
import logging
from google import genai
from google.genai import types

logger = logging.getLogger(__name__)


def get_ai_answer(question):

    api_key = os.getenv("GEMINI_API_KEY")

    if not api_key:
        return "Gemini API key is not configured. Please contact the administrator."

    try:
        client = genai.Client(api_key=api_key)

        response = client.models.generate_content(
            model="gemini-3.5-flash-lite",
            contents=question,
            config=types.GenerateContentConfig(
                system_instruction=(
                    "You are EduAI, a friendly and knowledgeable AI education tutor. "
                    "Help students understand programming, computer science, "
                    "mathematics, and other educational topics. "
                    "Explain concepts in simple language with examples. "
                    "Use step-by-step explanations when helpful. "
                    "Be supportive and encourage students to learn."
                ),
                temperature=0.7,
                max_output_tokens=1024
            )
        )

        answer = response.text

        if not answer:
            return "Sorry, I couldn't generate an answer. Please try again."

        return answer.strip()

    except Exception:
        logger.exception("Gemini API request failed")
        return "Sorry, I'm unable to generate an answer right now. Please try again later."
