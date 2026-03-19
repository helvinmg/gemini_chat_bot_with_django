#Chatbot using Gemini API 
from google import genai
client = genai.Client(api_key="KEEP YOUR API KEY HERE")

def get_response(prompt):
    response = client.models.generate_content(model="gemini-2.5-flash",contents=prompt+"(response should be in 2 sentence)" )
    return(response.text)

# prompt=input("user question: ")
# print("gemini response: ",get_response(prompt))
