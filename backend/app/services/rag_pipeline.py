
import time

from langchain_google_genai import ChatGoogleGenerativeAI
from langchain_core.prompts import ChatPromptTemplate

from app.services.vector_store import load_vector_store
from app.config.settings import GEMINI_API_KEY


def extract_answer(response):
    """Convert Gemini response content into plain text."""

    content = response.content

    if isinstance(content, str):
        return content

    if isinstance(content, list):
        text_parts = []

        for item in content:
            if isinstance(item, str):
                text_parts.append(item)

            elif isinstance(item, dict):
                if item.get("type") == "text":
                    text_parts.append(item.get("text", ""))

        return "\n".join(text_parts).strip()

    return str(content)


def ask_question(question: str, document_id: str):

    # Step 1: Load FAISS database
    print("Loading FAISS database...")

    vector_store = load_vector_store(document_id)

    # Step 2: Retrieve relevant chunks
    print("Searching for relevant information...")

    retriever = vector_store.as_retriever(
        search_kwargs={"k": 3}
    )

    documents = retriever.invoke(question)

    if not documents:
        return {
            "answer": "Information not found in the uploaded document.",
            "sources": []
        }

    # Step 3: Prepare context
    context = "\n\n".join(
        f"Page {doc.metadata.get('page', 'Unknown')}:\n"
        f"{doc.page_content}"
        for doc in documents
    )

    # Step 4: Create prompt
    prompt = ChatPromptTemplate.from_messages([
        (
            "system",
            """
            You are EduMind AI, an educational assistant.

            Answer using only the information in the uploaded
            document context.

            If the answer is unavailable, say:
            Information not found in the uploaded document.

            Explain in simple English.
            Use headings and bullet points when helpful.
            """
        ),
        (
            "human",
            """
            Context:
            {context}

            Question:
            {question}
            """
        )
    ])

    # Step 5: Connect to Gemini
    llm = ChatGoogleGenerativeAI(
        model="gemini-3.1-flash-lite",
        temperature=0,
        google_api_key=GEMINI_API_KEY
    )

    # Step 6: Create RAG chain
    chain = prompt | llm

    # Step 7: Generate answer with retry
    response = None

    for attempt in range(3):

        try:
            print(f"Calling Gemini... Attempt {attempt + 1}")

            response = chain.invoke({
                "context": context,
                "question": question
            })

            print("Gemini response received successfully.")
            print("GEMINI RESPONSE:", repr(response.content))

            break

        except Exception as e:

            error_message = str(e)

            if "503" in error_message or "UNAVAILABLE" in error_message:

                if attempt < 2:
                    wait_time = 2 ** (attempt + 1)

                    print(
                        f"Gemini is busy. Retrying in {wait_time} seconds..."
                    )

                    time.sleep(wait_time)

                else:
                    raise Exception(
                        "Gemini is temporarily unavailable. "
                        "Please try again later."
                    )

            else:
                raise

    # Step 8: Extract plain text
    answer = extract_answer(response)

    # Step 9: Collect source pages
    sources = sorted({
        doc.metadata.get("page")
        for doc in documents
        if doc.metadata.get("page") is not None
    })

    # Step 10: Return answer and sources
    return {
        "answer": answer or "Unable to extract the answer from Gemini.",
        "sources": sources
    }
