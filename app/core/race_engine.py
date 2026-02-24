import concurrent.futures
from app.core.llm import generate_response  # Ollama
from app.services.gemini_client import generate_gemini_response


def run_race_mode(prompt: str, timeout: int = 20):
    """
    Runs Ollama and Gemini in parallel.
    Returns the fastest successful response.
    """

    with concurrent.futures.ThreadPoolExecutor() as executor:
        futures = {
            executor.submit(generate_response, prompt): "ollama",
            executor.submit(generate_gemini_response, prompt): "gemini",
        }

        done, pending = concurrent.futures.wait(
            futures,
            timeout=timeout,
            return_when=concurrent.futures.FIRST_COMPLETED
        )

        for future in done:
            try:
                result = future.result()
                # Cancel the slower one
                for p in pending:
                    p.cancel()
                return result
            except Exception:
                continue

    return "Both models failed."
