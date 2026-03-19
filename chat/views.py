from django.shortcuts import render
from django.views.decorators.http import require_POST
from .gemini_client import get_response
from django.http import JsonResponse

def home(request):
    return render(request, 'index.html')

@require_POST
def chat_api(request):
    user_prompt = request.POST.get('prompt')
    if user_prompt:
        response = get_response(user_prompt)
        return JsonResponse({'response': response})
    else:
        return JsonResponse({'error': 'No prompt provided'})
