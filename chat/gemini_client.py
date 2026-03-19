#Chatbot using Gemini API 
from google import genai
client = genai.Client(api_key="AIzaSyB8ys5s0ys3BHFEkv5WPgveZDSwN2n8AdU")

def get_response(prompt):
    response = client.models.generate_content(model="gemini-2.5-flash",contents=prompt+"(response should be in 2 sentence)" )
    return(response.text)

# prompt=input("user question: ")
# print("gemini response: ",get_response(prompt))
