# Alexis, after hours

Implemented experience for the portfolio terminal, September 21, 2026.

The visitor should get a feel for Alexis before deciding to contact him: his interests, humor, and way of explaining things. The interface calls itself an AI edition throughout. It can stand in for an introductory conversation; personal commitments and details it does not know go to the real Alexis.

## The interaction

1. A short, immediately visible welcome invites the visitor to pull up a chair. No typing animation gates the controls.
2. Three lines offer different openings: get to know Alexis, debate The Beatles, or challenge his comedy.
3. Clicking a line sends it as the visitor's message. The reply streams into the same transcript, with a stop button and Escape cancellation.
4. A successfully answered choice reveals its next branch and places it first. Other paths remain available. Twelve authored choices span three paths; each appears until successfully answered, then retires for this conversation.
5. Visitors can type at any point between replies, explore another branch, view projects, or contact Alexis. Exhausting the deck invites a free-form question. Starting over clears the local conversation and branches, without resetting the server quota.

Example: “Tell me a joke. I’m a tough crowd.” → AI joke → “That joke needs a code review. Try again.” → another joke → “Roast my 47 open browser tabs. Gently.” → playful response → “Plot twist: are you actually Alexis?” → honest AI disclosure.

The game mechanic is discovering dialogue branches. It follows the existing draft's preference for exploration without XP, scores, or badges. Free-form messages do not consume an authored branch. No extra AI calls generate choices.

## Voice and content

Replies aim for specific answers in natural Spanish or English, occasional questions back, and dry understated humour. A joke request asks for an actual punchline. Identity questions receive an explicit AI explanation.

The register is one voice in every topic: relaxed, warm and direct, still fit for a recruiter to read, without slang, profanity, filler openers or customer-service phrasing.

The bot talks about anything, not only about Alexis's work. It never says where its knowledge comes from: the word "dossier" is in no instruction the model receives (a test checks it), and the rules forbid citing notes, records or the CV as the reason for not knowing something. "Eso no lo sé" is enough.

The prompt prohibits invented personal memories, live activities, pricing, or promises. This guides generation; it is not a guarantee that every response will be correct. Live response quality still needs review with Alexis.

English and Spanish interface copy and conversation choices are included.

## The CV dossier

`src/lib/profile/cv.ts` holds Alexis's CV as structured bilingual data and is the only source the chatbot may use for experience answers: identity, contact, hiring status, profile, both roles, the seven projects of his own, skills, education and extracurriculars. `buildCvBrief(language, detail)` renders it as prompt text.

Every turn carries the **spine**: identity, contact, hiring status, profile, every role and every project by name and period, the full skills table, education and the extracurriculars. No fact category is ever missing, so the bot can always place a question even when it cannot answer it in depth. The `detail` level then decides which bullets are expanded: all of them on hiring, experience and tech turns, only the projects on a projects turn, none on contact, personal and chat turns. Work turns get everything because his AI work lives in the projects and his payments work in the roles, and a recruiter may ask about either. A summarised dossier carries a line telling the model to invite a specific question rather than improvise the missing detail. Topic detection runs per turn, so the follow-up question gets the depth the first one lacked. A question about Alexis that detection cannot place (`general`) gets the full dossier. Anything that is not about him (`chat`: football, films, "let's talk about something else") gets the spine only, no project catalog, and a focus that tells the model to pick up the subject and leave his work alone. A bare follow-up such as "¿y eso?" keeps the topic of the turn before.

Two things travel with it. `HIRING` states that Alexis left Inverater after the October 2024 – September 2026 role, that Inverater is still operating, and that he is actively looking. The guardrails are split in two: `GUARDRAILS_CORE` rides on every turn and forbids quoting a salary, inventing any fact, or committing to an interview, start date, visa or relocation. `GUARDRAILS_CREDENTIALS` joins the turns that expand detail, where the traps live: PCI certification (he took part in a review, contributed technical evidence and aligned the system with the guidelines, nothing more), a finished degree (he expects to graduate in 2027), certifications other than his two from AWS, an English level above professional working proficiency, and any figure used for something it does not measure.

The current source is the December 2026 CV. True detail from the September one that the new CV leaves out (Parkar, the DFINITY grant, the ERC contracts, LIMA-LAMA) is kept. The phone number and home city printed on the CV are left out on purpose, and a test checks it.

`INTERESTS` holds what is not in the CV: his music, the guitars he plays, his teams and the game he is playing, as he gave them on December 23, 2026. It travels on every turn, so football talk can mention his team.

**When the CV or his tastes change, edit `src/lib/profile/cv.ts` and nothing else.** Both the terminal chat and the Orbit voice assistant read from it, as does the `/about` one-liner in `portfolio-content.ts`.

## Where the persona lives

The persona is server-owned. The browser posts the typed text plus a language and nothing more; `/api/chat` rejects a client-supplied `system` or `developer` role with 400 and strips any `[[SYS]]` block out of a turn before the model sees it. A visitor cannot rewrite the character from the composer.

`src/lib/profile/direction.ts` detects a topic from the visitor's turns — hiring, experience, projects, tech, contact, personal, general or chat — and closes the instructions with a focus paragraph for it, after the CV, so it weighs more. The hiring focus is the recruiter path: it leads with the concrete answer, is exact about dates and numbers, and routes compensation, interviews, start dates, notice periods, visas and relocation to alexis.rs@proton.me instead of answering them.

Scaling the CV by topic saves tokens on contact and personal turns. It used to save them on `general` turns too, and that is where the bot was missing its facts; see Grounding. `briefDetailFor(topic)` is the single place that mapping lives; Orbit calls it too, which matters because it replays its system prompt on the tool follow-up and so pays for the dossier twice per question.

## Grounding

The exercise done on the AI Penguins bots (`docs/bots-rag-eval.md` in that repository), applied here on December 23, 2026. There, invented answers went from 9 to 1 in 39 factual questions. The lesson was that a model invents when the fact does not reach it, and that it needs permission to say it does not know.

| AI Penguins | Here |
|---|---|
| A penguin at a counter always gets its menu | A question nobody classified gets the whole dossier and its guardrails |
| The knowledge base carries the words players use | `detectTopic` ignores accents, checks both languages, knows slang and project names, and matches whole words |
| The rules allow not knowing | `GROUNDING_RULES`, shared by the terminal and Orbit, which also say how: like a person, without mentioning sources |
| The situation names the weekday | `todayLine`, in Monterrey time |
| `grounding.py` drops figures nobody gave the model | `src/lib/profile/grounding.ts` |

Project tags now travel with the catalog, so "do you know Python?" can point to NoNamedBot instead of a flat no.

**The figure check** reads each finished sentence before it is shown. An amount of money, a percentage, a number of years, a head or volume count, or a calendar year that is not in the CV, the project list or the visitor's own messages is withheld: the first such sentence becomes "I don't know that number; better ask the real Alexis", later ones disappear. The reply therefore streams by sentences instead of by tokens. A future year passes only in a sentence about his degree or his certificates, so "expected graduation: 2027" cannot turn into a start date. Assistant turns sent by the browser are not evidence, since a visitor could forge them. Each case logs `CHAT GROUNDING` with a count and the topic, never the text.

It does not catch an invention without a figure, a true figure applied to the wrong thing, a number of months, or a figure the visitor supplied and the model accepted. Personal and chat turns skip it, so a joke, the year of an album or the sales of a video game can carry any number.

### Measured

`node scripts/eval-chat.mjs` asks the 59 questions in `evals/chat_questions.json` through the real route with a stand-in provider. It is free and makes no network requests.

| | Before | After |
|---|---|---|
| The needed fact reaches the model | 8 of 30 | 30 of 30 |
| Plain conversation stays free of CV detail | 6 of 6 | 6 of 6 |
| Average instructions | 8,010 characters | 17,143 characters (+114%) |

Claude wrote 53 of the questions already knowing where detection failed, and the changes were made with them in view, so both columns exaggerate the improvement. The other six are the ones the terminal suggests, and they already worked.

The "before" column was measured before the December CV arrived, against the facts the site had then. That CV accounts for most of the extra length: before it, the instructions averaged 12,011 characters.

The second row is only a safeguard against sending too much. It was already 6 of 6 when the bot was answering small talk with what "the dossier" said, so it says nothing about how a reply sounds.

**Neither invented answers nor how natural the conversation sounds has been checked with the real model yet.** That takes real replies: `--authorize-spend` sends the questions to the model and saves the replies to `evals/results/`, to be read one by one. Run it with `--root` pointing at an older checkout for the "before" column.

## Recovery and access

- Network or provider failures keep the message visible and offer a one-click retry. Failed and interrupted turns are excluded from subsequent model context.
- Rate limits explain that the chat needs a break and keep projects/contact accessible.
- Stop preserves partial text without advancing a branch. A 60-second request timeout releases a stalled composer.
- Transcript and branch state stay in component memory; this change does not persist them in browser storage. Requests still go to the configured AI provider.
- Arrow keys move among choices; all actions are native buttons. Focus returns to the choice deck after its reply. Unique composer IDs support multiple mounts. Screen-reader announcements announce status and completed replies without reading every streamed token.
- The transcript scrolls independently, respecting visitors who scroll up. The composer stays below it. Mobile input text is 16px; choices and send/stop controls have 44px targets. Reduced motion removes choice transitions.

## Scope and validation

This implements the portfolio terminal shared by desktop and mobile. The separate menu-bar voice assistant and the rest of the larger draft behavior plan are unchanged.

Static checks: targeted ESLint, TypeScript without emit, and `git diff --check`. Run the lightweight regression suite with:

```sh
node --max-old-space-size=768 --test scripts/test-chat.mjs
```

The suite needs only `typescript` from `node_modules`. Forty-two tests cover branch reachability, no repeats, translated choices, fragmented SSE, error propagation, rejected client system roles, server-owned persona instructions, both provider paths, quota reporting, recruiter topic routing in both languages, the CV facts and guardrails reaching the model, the absence of the retired persona's contact details and stack, the Spanish dossier, the voice assistant sharing and scaling the same dossier, the spine surviving at the shallowest depth, the detail appearing only where the turn needs it, topic detection with slang and without accents, open conversation kept apart from the CV, and the figure check in single and streamed replies. Provider calls are mocked; the suite starts no server and makes no network requests.

Browser layout, phone keyboard behavior, assistive technology behavior, and live generated humor remain to be checked when running the site is authorized. No server, preview, or production build was started for this work.
