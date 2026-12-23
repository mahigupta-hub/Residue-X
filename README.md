# ResidueX

> **One voice query. The best-fit residue option. Transparent net cost.**

ResidueX is a prototype decision-support platform that helps farmers explore ways to manage paddy straw after harvest. Farmers can enter their situation, review the details captured by the system, compare residue-management options, explore nearby providers, and prepare an enquiry for approval.

---

## Table of contents

- [The problem](#the-problem)
- [Our USP](#our-usp)
- [How ResidueX works](#how-residuex-works)
- [Residue-management options](#residue-management-options)
- [Transparent net-cost estimates](#transparent-net-cost-estimates)
- [Key features](#key-features)
- [Technology stack](#technology-stack)
- [Project structure](#project-structure)
- [Getting started](#getting-started)
- [Optional language-model intake](#optional-language-model-intake)
- [API reference](#api-reference)
- [Run tests and build](#run-tests-and-build)
- [Pilot area and research](#pilot-area-and-research)
- [Current limitations](#current-limitations)
- [Future improvements](#future-improvements)
- [Contribution guidelines](#contribution-guidelines)

## The problem

After paddy harvest, farmers have a limited period to clear their fields before the next crop. Choosing how to manage the straw involves practical questions:

- How much straw is available?
- How many days are left before the field is needed?
- Is suitable machinery accessible?
- Can the straw be sold or supplied to a processor?
- How will transport and other costs affect the farmer's final net outcome?

Information about machinery, buyers, processors, and costs can be difficult to compare in one place. ResidueX brings these considerations into a single decision-support flow.

## Our USP

### One voice query → the best-fit residue option, with transparent net cost.

A farmer can describe their situation in natural language. ResidueX extracts the details it recognises, displays them for the farmer to review, and evaluates the available pathways using the provider and cost data in the prototype.

Instead of showing only a headline price, the platform is designed to make the assumptions behind an estimated net outcome visible.

**Current voice-input status:** The backend accepts text or a speech transcript as intake input. The current frontend intake screen is form-based and marks voice input as coming soon. Live microphone capture and speech-to-text are not implemented in this version.

## How ResidueX works

1. **Choose a language** — select Punjabi, Hindi, or English.
2. **Enter farm details** — provide the crop, straw quantity, village, deadline, machinery access, residue condition, and preferences.
3. **Review the read-back** — check the details extracted by the system and correct anything that is wrong or missing.
4. **Confirm the case** — confirm the information before proceeding.
5. **Compare residue options** — review the four pathways, estimated net outcomes, time, effort, confidence, and calculation assumptions.
6. **Explore providers** — browse machinery hubs, buyers, processors, and transport providers on the map and in the provider list.
7. **Prepare an enquiry** — generate and review a draft for a selected provider.
8. **Approve the draft** — the prototype records approval but does not send a real message.

```text
Choose language
      ↓
Enter farm and straw details
      ↓
Review details and make corrections
      ↓
Confirm the case
      ↓
Compare four residue-management options
      ↓
Explore nearby providers
      ↓
Prepare an enquiry draft
      ↓
Review and approve the draft
      ↓
Approval recorded in demo mode
(No external message is sent)
```

## Residue-management options

| Option | Description |
| --- | --- |
| **In-situ management** | Use a machinery package to manage and incorporate straw in the field. |
| **Sell straw** | Sell baled paddy straw to a buyer. |
| **Processing** | Supply baled straw to a processor, such as a pellet or bio-energy unit. |
| **Pool with neighbours** | Combine quantities from multiple farms to meet a provider's minimum lot and coordinate collection. |

A pathway may be shown as available, unavailable, or requiring a quote or more information. If the dataset does not contain a required price, the system indicates that a quote is required rather than inventing a value.

## Transparent net-cost estimates

The economics engine uses the farmer's case details, configured parameters, and provider quotes. It is deterministic and does not use a language model to calculate prices.

For eligible pathways, the engine produces **low, base, and high net-outcome scenarios**, along with the assumptions and quote information used in each calculation.

### Model assumptions

| Item | Current approach |
| --- | --- |
| Paddy-straw yield | 2–3 tonnes per acre, with 2.5 tonnes as the base case. The parameter file links this conversion to source register ID `S22` (CEEW). |
| Road distance | Estimated as 1.3 × straight-line distance. This is a team assumption and is labelled as simulated. |
| Pathway time and effort | Configured in `Backend/data/parameters.json` and labelled as simulated. |
| Provider prices | Read from quote records loaded into the database. Missing prices are not treated as zero or replaced with guesses. |
| Net outcome | Money received from sale, where applicable, minus the farmer-borne costs represented in the model. |


## Key features

- Interface strings for Punjabi, Hindi, and English.
- Farmer case intake and structured read-back.
- Rule-based extraction from typed text or a speech transcript.
- Optional language-model assistance for fields not identified by the rules.
- Case correction and confirmation before evaluation.
- Comparison of four residue-management pathways.
- Low, base, and high net-outcome estimates with visible assumptions.
- Provider directory with map and list views.
- Enquiry-draft generation and a farmer-approval step.
- Simulated provider and quote data for prototype demonstrations.

## Technology stack

### Frontend

- React
- Vite
- Tailwind CSS
- React Router
- React Leaflet and Leaflet
- i18next and react-i18next
- Zustand

### Backend

- Python
- FastAPI
- SQLAlchemy
- Pydantic
- SQLite
- Pytest and HTTPX

## Project structure

```text
Residue-X-main/
├── Backend/
│   ├── app/
│   │   ├── main.py          # FastAPI application and routes
│   │   ├── db.py            # Database setup and sessions
│   │   ├── economics.py     # Residue-pathway evaluation
│   │   ├── intake.py        # Text extraction and read-back
│   │   ├── importer.py      # Provider CSV import
│   │   ├── models.py        # Database models
│   │   └── schemas.py       # API request and response schemas
│   ├── data/
│   │   ├── parameters.json  # Model parameters and pilot-village data
│   │   └── providers.csv    # Prototype provider and quote records
│   ├── tests/               # Backend tests
│   └── requirements.txt
│
├── frontend/
│   ├── src/
│   │   ├── api/              # API client
│   │   ├── components/       # Shared UI components
│   │   ├── screens/          # Application screens
│   │   ├── App.jsx
│   │   └── i18n.jsx          # Language configuration and translations
│   ├── package.json
│   └── vite.config.js
│
├── residuex-research/
│   ├── 01_source_register.csv
│   ├── 02_district_choice.md
│   ├── 03_public_data/
│   ├── 04_simulated_providers.csv
│   ├── 05_persona_cards.md
│   ├── 06_competitor_evidence.md
│   └── 07_slide_wording.md
│
└── README.md
```

## Getting started

### Prerequisites

Install the following before running the project:

- **Python 3.10 or later**
- **Node.js and npm**

Run the backend and frontend in separate terminals.

### 1. Set up the backend

From the project root:

```bash
cd Backend
python -m venv .venv
```

Activate the virtual environment.

**Windows PowerShell**

```powershell
.venv\Scripts\Activate.ps1
```

**macOS / Linux**

```bash
source .venv/bin/activate
```

Install the dependencies and start the API:

```bash
pip install -r requirements.txt
uvicorn app.main:app --reload
```

The backend will be available at:

| Service | URL |
| --- | --- |
| API | `http://localhost:8000` |
| Interactive API documentation | `http://localhost:8000/docs` |
| Health check | `http://localhost:8000/health` |

On startup, the application creates the database tables and imports the default provider records if the provider table is empty.

### 2. Set up the frontend

Open a second terminal from the project root:

```bash
cd frontend
npm install
npm run dev
```

Open the local URL printed by Vite. The default development URL is usually:

```text
http://localhost:5173
```

The frontend API client uses `http://localhost:8000` by default. To change the backend address, check `frontend/src/api/client.js` and update the configuration used by your environment.

## Optional language-model intake

The intake parser works without an external AI service. It first uses offline, rule-based extraction for details such as crop, quantity, village, deadline, machinery access, residue condition, and preferences.

An optional Anthropic integration can attempt to fill fields that the rules did not identify.

To enable it:

1. Install the optional package:

   ```bash
   pip install anthropic
   ```

2. Set `ANTHROPIC_API_KEY` in the backend environment.
3. Optionally set `LLM_MODEL` to choose the model.

If the package or API key is unavailable, offline extraction still works. Unknown fields are left empty rather than guessed.

## API reference

| Method | Endpoint | Purpose |
| --- | --- | --- |
| `GET` | `/health` | Check API status and view the prototype disclaimer. |
| `POST` | `/cases` | Create a farmer case from text and/or structured fields. |
| `GET` | `/cases/{case_id}` | Retrieve a case and its read-back details. |
| `PATCH` | `/cases/{case_id}` | Correct case details. A correction resets confirmation. |
| `POST` | `/cases/{case_id}/confirm` | Confirm the farmer's case details. |
| `GET` | `/cases/{case_id}/options` | Evaluate the four residue-management pathways. |
| `GET` | `/providers` | List providers and their quotes; supports an optional `type` filter. |
| `POST` | `/import/providers` | Import the default provider data or supplied CSV text. |
| `POST` | `/cases/{case_id}/enquiry/draft` | Generate enquiry drafts for selected provider IDs. |
| `POST` | `/cases/{case_id}/enquiry/approve` | Record farmer approval in prototype mode. |

For request and response schemas, start the backend and open:

[`http://localhost:8000/docs`](http://localhost:8000/docs)

## Run tests and build

### Backend tests

From the project root:

```bash
cd Backend
pytest
```

### Frontend lint and production build

From the project root:

```bash
cd frontend
npm run lint
npm run build
```

To preview the production build locally:

```bash
npm run preview
```

## Pilot area and research

The prototype parameters include the Punjab villages of **Sangrur, Sunam, Dhuri, and Bhawanigarh**.

The `residuex-research/` directory contains the source register, district-selection rationale, public-data notes, simulated provider data, persona cards, competitor evidence, and presentation wording. Claims and figures used in presentations should be checked against the source register and cited source material.

## Current limitations

- The frontend does not yet implement live microphone capture or speech-to-text.
- Provider records and quotes include simulated data; this is not a live provider marketplace.
- Road distance uses a simplified straight-line multiplier, not live road routing.
- Provider availability, prices, service areas, and minimum lot sizes need validation with real providers.
- Enquiry approval is a prototype interaction. The backend returns `sent: false`; no external message is delivered.
- Net outcomes are estimates based on the current model and available data, not guaranteed farmer income.

## Future improvements

- Implement frontend speech capture and speech-to-text.
- Validate provider profiles, quotes, minimum quantities, and service areas with local partners.
- Integrate road-network routing and verified transport costs.
- Test the intake and read-back flow with farmers in Punjabi, Hindi, and English.
- Add a secure provider-contact workflow with consent, delivery tracking, and clear status updates.
- Revisit model assumptions as better local data becomes available.

---

**ResidueX — clearer choices for paddy-straw management, with costs farmers can inspect.**
