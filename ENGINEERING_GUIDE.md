# LIMITLESS — Health education engineering and safety guide

The [README](README.md) describes implemented features, prior measurements and known limitations. This guide organizes that information into workflows and proposed acceptance tests; it does not certify clinical effectiveness or reproduce earlier measurements. LIMITLESS is educational wellness software, not a medical service.

## Application flow

~~~mermaid
flowchart TD
 A[User opens app] --> B{Choose activity}
 B --> C[Traditional healthcare library]
 B --> D[Wellness log]
 B --> E[AI educational assistant]
 B --> F[Emergency information]
 C --> G[Sources and evidence limitations]
 D --> H[Device-local data and charts]
 E --> I[Server-side provider routing]
 I --> J[Informational answer with uncertainty]
 F --> K[Official emergency channels]
~~~

Traditional health information must distinguish historical use, experimental evidence and established clinical guidance. An entry should identify its source, evidence limitations and relevant cautions. Natural products are not necessarily safe. A plant image classifier cannot establish that an item is edible or medically appropriate; visually similar species can differ dramatically in toxicity.

## AI interaction mechanism

~~~mermaid
flowchart LR
 Q[Question] --> S[Server API]
 S --> P[Configured provider adapter]
 P --> X{Valid response?}
 X -->|Yes| R[Educational response]
 X -->|No| F[Bounded failover]
 F --> P
 F --> E[Clear unavailable status]
~~~

The documented provider adapters support failover. A proposed release check verifies request limits, maximum retries and timeout behavior, then confirms that missing or invalid credentials do not leak into error output. Health-related questions should avoid unsupported diagnosis, prescriptions and false reassurance. Urgent symptoms require an appropriate emergency or professional-care message, not an extended chatbot workflow.

## Data and privacy

The README describes device-local health data without configured cloud synchronization. Users should understand that local storage may be lost on device changes or browser clearing and is not encrypted at rest by the application. Proposed safeguards include explicit retention settings, data export with a warning about sensitive contents, deletion verification and minimization of health data sent to model providers. A provider request should not automatically include the entire wellness history.

## Acceptance scenarios

| Scenario | Expected result |
| --- | --- |
| Plant identification uncertain | Show uncertainty and avoid consumption advice |
| Provider unreachable | Honest failure state or bounded fallback |
| Empty wellness log | No invented measurements |
| Invalid input | Clear validation |
| Hospital search | Source and limits of facility data visible |
| Emergency information | No claim of automatic dispatch |
| Reminder with closed app | No unsupported background delivery promise |
| Reduced motion | Usable interface without mandatory animation |

## Release evidence

Record actual Next.js build and type-check results and validate test fixtures without real patient data. For performance, distinguish initial JavaScript, time to first response and interaction responsiveness. Historical measurements in the README are useful baseline records but must not be represented as current after unrelated changes. Before any public release, review medical content with qualified professionals, confirm regional emergency information, inspect privacy implications and test failure paths.
