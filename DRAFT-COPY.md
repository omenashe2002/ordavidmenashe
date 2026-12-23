# Draft copy waiting for your approval

Everything here was written by Claude, not by you. Each item is also marked in its file with the word DRAFT (in the file itself, never shown on the page). Nothing below changes your own wording elsewhere. Approve, edit or delete each one before publishing.

| # | Where | Draft copy | Status on the site |
|---|---|---|---|
| 1 | Home headline (`src/content/pages/home.md`) | "Who answers when code acts?" | **Not live.** Only a note in the file. The live headline is still yours. |
| 2 | About, third sentence of the opening paragraph (`about.md`) | "My note on DAO liability is forthcoming in the Fordham Journal of Corporate and Financial Law, and my co-written paper on liability for AI agents won first place at the Paul Hastings Fintech Crypto Legal Hackathon." | Live in the draft |
| 3 | About, "Legal AI" as a list of roles (`about.md`) | Five bullets built from your paragraph (original below) | Live in the draft |
| 4 | About, new section "What I am looking for" (`about.md`) | "I am looking for a full-time position after I graduate in May 2027, in digital assets and financial regulation, fintech, or the law of AI. I am also glad to hear from people working on stablecoins, DeFi, and AI agents about research, writing, or speaking." | Live in the draft. **I guessed at your goals; please correct it.** |
| 5 | Contact, one line on what is welcome (`src/pages/contact/index.astro`) | "Recruiting conversations, speaking invitations, collaboration, and questions about my research are all welcome." | Live in the draft |
| 6 | Newsletter page, pointer for new readers (`newsletter.md`) | "New here? Start with the welcome post." (links to the welcome post) | Live in the draft |
| 7 | Home, recognition row (`home.md`) | "First place, Paul Hastings Fintech Crypto Legal Hackathon" and "Forthcoming, Fordham Journal of Corporate and Financial Law" (from your own pages) | Live |
| 8 | Newsletter signup privacy line (all signup forms) | "Your email is used only to send the newsletter. Sent via Buttondown." (the wording from your brief) | Live |
| 9 | Card labels | "Paper, video, and interactive simulator" (hackathon, from your brief) and "Law review note" (DAO card, from your brief) | Live |
| 10 | Experience, Wyoming entry | Rewritten with the three bullets from your resume, in the past tense, because the clerkship ended in December | Live |
| 11 | Experience, Resume PDF (`public/Or-Menashe-Resume.pdf`) | Rebuilt from your resume with your address, phone and school email left out, and the two fixes from your brief ("Fordham Journal...", "sole Senior Notes Editor") | Live |
| 12 | Newsletter issue 2026-12-15 "No Questions Asked", the one-sentence description (`src/content/newsletter/2026-12-15.md`) | "On one Thursday a law firm announced a merger and the FDIC said stablecoins are not insured. Both were about the same question: who can stop the exits, and who answers when people start to leave?" Shown under the title and in link previews. | Live |
| 13 | Same issue, caption under the cover photo | "A crowd outside the American Union Bank on West 37th Street in New York during a run on the bank in the early 1930s." **The photo's credit and exact date are not known. Please send them and I will add a credit line.** | Live |
| 14 | Paper "Who Decides? Board Governance for Stablecoin Issuers", the one-sentence description (`src/content/writing/who-decides-board-governance-for-stablecoin-issuers.md`) | "The GENIUS Act regulates what backs a stablecoin but not who inside the issuer decides what to hold, what to sell in a run, and whose coins to freeze. This paper proposes a board risk committee, annual board certification, a board-approved freeze policy, and ownership disclosure." | Not live until merged |
| 15 | Same paper, the line above the title | "Written for Global Capital Markets and Governance, December 2026" (the cover page's professor name and exam number are left out) | Not live until merged |
| 16 | Newsletter issue 2026-12-28 "Just Win", the one-sentence description (`src/content/newsletter/2026-12-28.md`) | "The Broncos keep winning games their numbers say they should lose. A look at what goes wrong when we chase a number instead of the thing it measures, from AI token counts to stablecoin volume to job applications." | Live |
| 17 | Same issue, caption under the cover photo | "Bo Nix after the Broncos beat the Packers, 34-26." (read from the scoreboard in the photo; the photo's credit is not known) | Live |
| 18 | Issue "Just Win", the two sentences after "27 coffee chats" | Light edit of your sentences: "...what matters is nothing more than the quality of the conversation and the network effect. What has worked for me is something I can’t quantify, but it is a quality that I can detect quickly in my chats." Your original is in the git history of `2026-12-28.md`. | Live |

## The original "Legal AI" paragraph (item 3), to put back if you prefer it

I founded Legal IQ and prototyped an AI-powered legal compliance platform for early-stage startups. In summer 2026, as a law clerk at Fidelity National Financial, I drafted research memoranda for in-house counsel on title insurance claims. I am now Fordham’s student ambassador for Harvey, the legal AI platform, and I hold Harvey’s Legal Engineering Certificate. I have also been a product advisor and growth fellow at Cubby Law, an AI-powered study tool, and a research assistant to Professor Aniket Kesari, building datasets for a computational analysis of judicial speaking patterns in federal appellate oral arguments.

## Things I did not build because they need your input

- Speaking and events list, and a Press list (no items given).
- "Start here" block on the Writing page: it is built and hidden. Fill `startHere` in `src/site.ts` with three links.
- X and SSRN links in the footer: built and hidden. Fill `x` and `ssrn` in `src/site.ts`.
- Video captions for the paper's video (needs a `.vtt` or `.srt` file).
- A domain email address: change `email` in `src/site.ts` once it exists.
