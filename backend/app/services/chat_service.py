from ..models import ChatRequest, ChatResponse, SourceDocument
from .document_service import list_documents
from .document_service import search_relevant_documents


INTENTS = [
    {
        "name": "gas_leak",
        "keywords": [
            "gas leak",
            "gas smell",
            "hazardous atmosphere",
            "fumes",
            "vapor leak",
        ],
        "source_titles": [
            "Emergency Evacuation Procedure",
            "Hazardous Atmosphere Response",
            "Incident Reporting Policy",
        ],
        "answer": (
            "Stop work immediately and evacuate the affected area. Do not use electrical switches, "
            "open flames, tools, vehicles, or anything else that could create sparks or ignition. "
            "Notify your supervisor and emergency response team right away. Isolate the area only if "
            "you are trained and it is safe to do so. Follow the site emergency procedure, and call "
            "emergency services when conditions are uncontrolled or people may be harmed."
        ),
    },
    {
        "name": "chemical_spill",
        "keywords": [
            "chemical spill",
            "spill",
            "leak",
            "splash",
            "exposure",
        ],
        "source_titles": [
            "Chemical Spill Response Procedure",
            "PPE Selection Matrix",
            "Incident Response Playbook",
        ],
        "answer": (
            "Stop work, isolate the area, and avoid contact with the material. Use a spill kit only "
            "if you are trained, it is safe, and the spill is within your site's cleanup limits. Wear "
            "the required PPE, notify your supervisor or safety team, report any exposure, and follow "
            "the Chemical Spill Response Procedure and the chemical SDS."
        ),
    },
    {
        "name": "ppe_chemical_handling",
        "keywords": [
            "ppe",
            "chemical handling",
            "chemical",
            "solvent",
            "hazardous material",
            "exposure",
            "gloves",
            "goggles",
            "respirator",
        ],
        "source_titles": [
            "PPE Selection Matrix",
            "Chemical Spill Response Procedure",
            "Incident Response Playbook",
        ],
        "answer": (
            "Before handling chemicals, review the SDS and site PPE matrix. Typical controls include "
            "chemical-resistant gloves, splash goggles or a face shield, protective clothing, "
            "closed-toe safety shoes, and respiratory protection if required by the SDS or site "
            "procedure. Confirm ventilation, container labeling, spill readiness, and the process for "
            "reporting exposures or spills. Always follow the site-specific SDS, procedure, and "
            "supervisor instructions."
        ),
    },
    {
        "name": "lockout_tagout",
        "keywords": [
            "lockout",
            "tagout",
            "loto",
            "energy isolation",
            "maintenance",
        ],
        "source_titles": [
            "Lockout Tagout Checklist",
        ],
        "answer": (
            "For lockout/tagout work, shut down the equipment, isolate all energy sources, apply "
            "authorized locks and tags, verify zero energy, and then perform the maintenance task. "
            "Locks and tags should be removed only by authorized personnel following the site LOTO "
            "procedure."
        ),
    },
    {
        "name": "incident_reporting",
        "keywords": [
            "report incident",
            "near miss",
            "injury",
            "accident",
            "submit incident",
        ],
        "source_titles": [
            "Incident Reporting Policy",
            "Incident Response Playbook",
        ],
        "answer": (
            "Record the location, incident type, severity, description, equipment involved, immediate "
            "actions taken, witnesses, and any required escalation. Submit the incident through the "
            "site reporting process and notify the supervisor or safety team according to the Incident "
            "Reporting Policy."
        ),
    },
]

EMERGENCY_DISCLAIMER = (
    "This assistant does not replace emergency services or official site procedures. "
    "For emergencies, call local emergency services and follow your site's emergency response plan immediately."
)


def _matched_keywords(question: str) -> list[str]:
    query = question.lower()
    intent = _matched_intent(query)
    return intent["keywords"] if intent else []


def _matched_intent(question: str) -> dict | None:
    query = question.lower()
    for intent in INTENTS:
        if any(keyword in query for keyword in intent["keywords"]):
            return intent
    return None


def _intent_sources(intent: dict | None) -> list[SourceDocument]:
    if not intent:
        return []

    documents_by_title = {doc.title: doc for doc in list_documents()}

    return [
        SourceDocument(
            title=documents_by_title[title].title,
            category=documents_by_title[title].category,
            excerpt=documents_by_title[title].summary,
        )
        for title in intent["source_titles"]
        if title in documents_by_title
    ]


def _build_answer(intent: dict | None) -> str:
    if intent:
        return intent["answer"]

    return (
        "Based on the available safety documents, review the relevant site procedure before continuing. "
        "Confirm required controls, notify a supervisor when conditions are unclear or changing, and "
        "document the situation, equipment involved, controls applied, and any required follow-up."
    )


def answer_question(payload: ChatRequest) -> ChatResponse:
    intent = _matched_intent(payload.question)
    source_models = _intent_sources(intent)
    if not source_models:
        sources = search_relevant_documents(payload.question)
        source_models = [
            SourceDocument(title=doc.title, category=doc.category, excerpt=doc.summary)
            for doc in sources
        ]

    return ChatResponse(
        answer=_build_answer(intent),
        sources=source_models,
        disclaimer=EMERGENCY_DISCLAIMER,
    )
