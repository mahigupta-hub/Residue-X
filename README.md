## ResidueX
One voice query. The best-fit residue option. Transparent net cost.
ResidueX is a prototype decision-support platform for farmers managing paddy straw after harvest. It helps a farmer describe their situation, review the details captured by the system, compare four residue-management pathways, explore nearby service providers, and prepare an enquiry for approval.
.
The problem
After paddy harvest, farmers have a limited period to clear their fields before the next crop. Choosing how to manage the straw can involve several practical questions:
How much straw is available?
How many days are left?
Is suitable machinery accessible?
Can the straw be sold or supplied to a processor?
What will transport and other costs mean for the farmer's final net outcome?
Information about machinery, buyers, processors and costs can be difficult to compare in one place. ResidueX brings these considerations into a single decision-support flow.
Our USP
One voice query → the best-fit residue option, with transparent net cost.
A farmer can describe the situation in natural language. ResidueX extracts the details it recognises, shows them back for confirmation, and evaluates the available pathways using the provider and cost data in the prototype.
The system is designed not just to show a headline price, but to make the assumptions behind an estimated net outcome visible.
Voice status: The backend supports text or a speech transcript as intake input. The current frontend intake screen is form-based and labels voice input as coming soon; live microphone capture and speech-to-text are not implemented in this version.
How it works
Choose a language — select Punjabi, Hindi or English.
Enter the farm details — provide crop, straw quantity, village, deadline, machinery access, residue condition and preferences. Text can also be sent to the backend intake endpoint.
Review the read-back — check the extracted details and correct anything that is wrong or missing.
Confirm the case — the system requires the key case details before the farmer proceeds.
Compare residue options — view the four pathways, their estimated net outcomes, time, effort, confidence and calculation assumptions.
Explore providers — browse machinery hubs, buyers, processors and transport providers in the map and provider list.
Prepare an enquiry — generate a draft for a selected provider and review it.
Approve the draft — the prototype records approval, but does not send a real message.
```text
Language selection
        |
Farmer and straw details
        |
Read-back and corrections
        |
Farmer confirms the case
        |
Compare four residue pathways
        |
Explore nearby providers
        |
Prepare enquiry draft
        |
Farmer reviews and approves
        |
Approval recorded in demo mode
(no external message is sent)
```
The four pathways
Pathway	Description
In-situ management	Use a machinery package to manage and incorporate straw in the field.
Sell straw	Sell baled paddy straw to a buyer.
Processing	Supply baled straw to a processor, such as a pellet or bio-energy unit.
Pool with neighbours	Combine quantities from multiple farms to meet a provider's minimum lot and coordinate collection.
A pathway can be returned as available, unavailable, or requiring a quote or further information. When the dataset does not contain a required price, the system should show that a quote is required instead of inventing a value.
Transparent net-cost estimates
The economics engine is deterministic: it uses the case details, configured parameters and provider quotes supplied to it. It does not use an LLM to calculate prices.
For eligible pathways, the engine produces low, base and high net-outcome scenarios. It also returns the assumptions and quote information used in the calculation.
Important model details:
Paddy straw yield: 2–3 tonnes per acre, with 2.5 tonnes as the base case. The parameter file links this conversion to source register ID `S22` (CEEW). It is used to convert tonnes to acres.
Road distance: estimated as 1.3 times straight-line distance. This is a team assumption and is labelled simulated.
Pathway time and effort: configured in `Backend/data/parameters.json` and labelled simulated.
Provider prices: taken from the quote records loaded into the database. Missing prices are not treated as zero or replaced with guesses.
Net outcome: money received from sale, where applicable, minus farmer-borne costs represented in the model.
The estimates depend on the completeness and accuracy of the input data. They should not be interpreted as guaranteed earnings, confirmed provider offers or live market prices.
Features
Punjabi, Hindi and English interface strings.
Farmer case intake and structured read-back.
Rule-based extraction from typed text or a speech transcript.
Optional language-model assistance for fields that rule-based extraction does not identify.
Case correction and confirmation before evaluation.
Comparison of four residue-management pathways.
Low, base and high net-outcome estimates with assumptions.
Provider directory with map and list views.
Enquiry draft generation and farmer approval step.
Simulated provider and quote data for prototype demonstrations.
Technology stack
Frontend
React
Vite
Tailwind CSS
React Router
React Leaflet and Leaflet for maps
i18next and react-i18next for language support
Zustand
Backend
Python
FastAPI
SQLAlchemy
Pydantic
SQLite
Pytest and HTTPX for testing
Project structure
```text
Residue-X-main/
├── Backend/
│   ├── app/
│   │   ├── main.py          # FastAPI app and API routes
│   │   ├── db.py            # Database setup and session handling
│   │   ├── economics.py     # Residue pathway evaluation
│   │   ├── intake.py        # Text extraction and read-back
│   │   ├── importer.py      # Provider CSV import
│   │   ├── models.py        # Database models
│   │   └── schemas.py       # API request and response schemas
│   ├── data/
│   │   ├── parameters.json  # Model parameters and pilot village data
│   │   └── providers.csv    # Prototype provider and quote records
│   ├── tests/               # Backend tests
│   └── requirements.txt
├── frontend/
│   ├── src/
│   │   ├── api/              # API client
│   │   ├── components/       # Shared interface components
│   │   ├── screens/          # Language, intake, read-back, options,
│   │   │                    # providers and approval screens
│   │   ├── App.jsx
│   │   └── i18n.jsx          # Language configuration and translations
│   ├── package.json
│   └── vite.config.js
├── residuex-research/
│   ├── 01_source_register.csv
│   ├── 02_district_choice.md
│   ├── 03_public_data/
│   ├── 04_simulated_providers.csv
│   ├── 05_persona_cards.md
│   ├── 06_competitor_evidence.md
│   └── 07_slide_wording.md
└── README.md
```
Getting started
Prerequisites
Python 3.10 or later
Node.js and npm
Run the backend and frontend in separate terminals.
1. Set up the backend
From the project root:
```bash
cd Backend
python -m venv .venv
```
Activate the environment.
Windows PowerShell
```powershell
.venv\Scripts\Activate.ps1
```
macOS / Linux
```bash
source .venv/bin/activate
```
Install the Python dependencies and start the API:
```bash
pip install -r requirements.txt
uvicorn app.main:app --reload
```
The backend will be available at:
API: `http://localhost:8000`
Interactive API documentation: `http://localhost:8000/docs`
Health check: `http://localhost:8000/health`
On startup, the application creates the database tables and imports the default provider records if the provider table is empty.
2. Set up the frontend
Open a second terminal from the project root:
```bash
cd frontend
npm install
npm run dev
```
Open the local URL printed by Vite. The default development URL is usually `http://localhost:5173`.
The frontend API client is configured to use the local backend at `http://localhost:8000`. If you need a different backend address, check `frontend/src/api/client.js` and update the configuration used by your environment.
Optional language-model intake
The intake parser works without an external AI service. It first uses offline, rule-based extraction for details such as crop, quantity, village, deadline, machinery access, residue condition and preferences.
An optional Anthropic integration can attempt to fill fields that the rules did not identify.
To enable the optional integration:
Install the package:
```bash
   pip install anthropic
   ```
Set `ANTHROPIC_API_KEY` in the backend environment.
Optionally set `LLM_MODEL` to choose the model.
If the package or API key is unavailable, the offline extraction still works. Unknown fields are left empty rather than guessed.
API endpoints
Method	Endpoint	Purpose
`GET`	`/health`	Check API status and view the prototype disclaimer.
`POST`	`/cases`	Create a farmer case from text and/or structured fields.
`GET`	`/cases/{case_id}`	Retrieve a case and its read-back details.
`PATCH`	`/cases/{case_id}`	Correct case details. A correction resets confirmation.
`POST`	`/cases/{case_id}/confirm`	Confirm the farmer's case details.
`GET`	`/cases/{case_id}/options`	Evaluate the four residue-management pathways.
`GET`	`/providers`	List providers and their quotes; supports an optional `type` filter.
`POST`	`/import/providers`	Import the default provider data or supplied CSV text.
`POST`	`/cases/{case_id}/enquiry/draft`	Generate enquiry drafts for selected provider IDs.
`POST`	`/cases/{case_id}/enquiry/approve`	Record farmer approval in prototype mode.
For request and response schemas, start the backend and visit `http://localhost:8000/docs`.
Running tests and checks
Backend tests
```bash
cd Backend
pytest
```
Frontend lint and production build
```bash
cd frontend
npm run lint
npm run build
```
To preview the production build locally:
```bash
npm run preview
```
Pilot area and research material
The prototype parameters include the Punjab villages of Sangrur, Sunam, Dhuri and Bhawanigarh. The `residuex-research/` directory contains the source register, district-selection rationale, public-data notes, simulated provider data, persona cards, competitor evidence and presentation wording.
The research folder is included to make the project's evidence and assumptions easier to review. Claims and figures used in presentations should be checked against the source register and cited source material.
Current limitations
The current frontend does not yet implement live microphone capture or speech-to-text.
Provider records and quotes include simulated data; this is not a live provider marketplace.
The road-distance calculation uses a simplified straight-line multiplier, not live road routing.
Availability, prices, service areas and minimum lot sizes need validation with real providers.
Enquiry approval is a prototype interaction. The backend explicitly returns `sent: false`; no external message is delivered.
Net outcomes are estimates based on the current model and available data, not guaranteed farmer income.
Future improvements
Implement speech capture and speech-to-text in the frontend.
Validate provider profiles, quotes, minimum quantities and service areas with local partners.
Integrate road-network routing and verified transport costs.
Test the intake and read-back flow with farmers in Punjabi, Hindi and English.
Add a secure provider-contact workflow with consent, delivery tracking and clear status updates.
Revisit model assumptions as better local data becomes available.
Contribution guidelines
When extending the project:
Keep source-backed data separate from simulated assumptions.
Preserve the quote-required state when a price is unavailable; do not invent prices.
Update tests when changing intake behaviour or economic calculations.
Document changes to assumptions in `Backend/data/parameters.json` and the research source register.
Keep the prototype disclaimer visible wherever simulated results are presented.
---
ResidueX — clearer choices for paddy-straw management, with costs farmers can inspect.
