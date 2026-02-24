from langchain_ollama import OllamaLLM

llm = OllamaLLM(model="phi3", temperature=0.7, num_predict=95)

def generate_response(prompt: str) -> str:
    response = llm.invoke(prompt)
    return response
