# Български лидерски форум · Website design v2

## What visitors need to decide

The first Bulgarian Leadership Forum is planned for 18–20 March 2027. The site should help evangelical leaders understand whom the forum serves, find a working network that fits their responsibilities, plan the three days, and understand how to apply. It also introduces BLF as a community for training, mentoring and cooperation across churches and professions. [BLF event content](../index.html)

Keep the event name and dates recognizable on every route. Use the same participation status wherever the site prompts people to apply. Give readers a personal introduction on the entry page and use a consistent, information-first layout for the program and application. Treat program and logistics as useful destinations in their own right, including before applications open.

## Design decisions from the benchmarks

The five examples were selected for their relevance to BLF’s decisions about mission, community, program planning, logistics and applications. The reviews include the observed patterns, edition context and evidence for each choice.

| Reference | Pattern applied to BLF |
| --- | --- |
| Fourth Lausanne Congress | Put the event facts beside the invitation. Explain what it means to participate in one working network across the forum before showing individual network entries. [Review](exploration/lausanne-congress.md) |
| XOXO 2024 | Describe the audience and experience in everyday language. Keep one authoritative schedule and give attendees concrete arrival and access information. [Review](exploration/xoxo-2024.md) |
| LDX3 New York | Pair the current participation action with the edition date. Use three day links and time-first rows, with prayer, meals and breaks in the timeline. [Review](exploration/leaddev-new-york.md) |
| SmashingConf Freiburg 2026 | Make day and date visible together. Clarify session formats in words and keep a single practical reference for venue and access information. [Review](exploration/smashingconf-freiburg.md) |
| TED2027 | Explain eligibility, review and separate confirmation in a short sequence immediately above the form. Keep application status and a route to help visible on the decision page. [Review](exploration/ted-2027.md) |

## Navigation

Use the full forum name as the text wordmark and link it to `/about`. Keep all four destination labels visible in order. On narrow screens, place the links below the wordmark and wrap them into two rows as needed. Mark the active route with an underline and `aria-current="page"`.

| Route | Navigation label | Visitor’s task |
| --- | --- | --- |
| `/about` | За форума | Understand the invitation and decide whether to explore the program or apply. |
| `/program` | Програма 2027 | Compare networks and find the events for a particular day. |
| `/registration` | Регистрация | Check eligibility and application status, then open the form when available. |
| `/contacts` | Контакти | Find travel and venue facts or ask the organizing team a question. |

Keep the footer compact with the forum name, edition dates and a link to contacts. Link across pages at the point where visitors need the information, especially from registration to the working networks and from the program to practical details.

## Page designs

### About

1. **Opening section.** Use «Български лидерски форум» as the H1. Put «18–20 март 2027 г.» next to the title with a plain-language indication that the date is planned while that remains its status. Suggested lead copy is «Среща на евангелски лидери от църквата и професионалната среда за обучение, менторство и сътрудничество.» Add the confirmed venue or city to the same information group when available. Use the primary action for the current application phase.
2. **What happens at the forum.** Introduce working networks, plenary sessions and practical workshops in short paragraphs. Mention prayer and time to meet other participants. Point people who want the details to «Работни мрежи» on the program page.
3. **Who is behind it.** Give the mission its own heading and make the forum’s evangelical Christian grounding explicit. Use the existing history and named organizing team to explain why BLF exists and who is responsible for it. An approved portrait and welcome from the national director can give the invitation a human voice.
4. **Next step.** After the team, offer one context-appropriate link to the program or application information. Put the practical information link in the event summary when there are confirmed attendance details.

### Program

Put the edition date and a short program summary under «Програма 2027». Immediately offer two section links, «Работни мрежи» and «График по дни». Put the preliminary status directly beside the content it qualifies.

**Working networks.** Start with the commitment «Всеки участник се включва в една работна мрежа за целия форум.» Show the six proposed networks in a grid that reads in the same order on every screen. Each entry contains the topic, one sentence about who it serves, then «Говорител» and «Български домакин». Use «Предложен говорител» or «Предложен домакин» where appropriate and «Предстои да бъде обявен» for an unpublished name. Keep the proposed arts network outside the six main entries while its inclusion is under discussion. Give the section a stable anchor at `/program#networks` for links from About and Registration.

**Daily schedule.** Put three date links above the chronological list. Give each day a full heading, such as «Четвъртък, 18 март», and a stable anchor such as `/program#march-18`. Keep all three days available on the page. Render each list row as a time range followed by the session title and optional confirmed room. Preserve formats through words such as «Работни мрежи», «Пленарна сесия» and «Работилница». Include arrival, breaks, meals, prayer and departure in their actual positions. Stack the time above the title when the two-column row gets crowded. Summaries elsewhere should link to this schedule or use the same event data.

Close the page with a link to the application conditions and a link to practical information. On narrow screens, date links can wrap. A chronological list and a network grid cover the two planning tasks with familiar interactions.

### Registration

Lead with «Регистрация» and one sentence explaining that participation is by application. Put the intended audience, the working-network link and the application sequence ahead of the form.

1. «Подавате кандидатура» with a short explanation of what candidates should prepare once the team confirms the form.
2. «Екипът разглежда кандидатурата» with the approved selection criteria at a useful level of detail.
3. «Получавате отделно потвърждение при одобрение» with the confirmed channel and notification timeline when available.

Place application dates and any participation conditions beside these steps when confirmed. Use a shared source for the edition dates and application phase. Keep the visible action, its accessible name and its destination aligned.

| Application phase | About primary action | Registration experience |
| --- | --- | --- |
| Before opening | «Вижте програмата» → `/program` | «Кандидатстването още не е отворено.» Show the process and link to the working networks. Add the opening date once confirmed. |
| Open with a verified responder URL | «Кандидатствайте» → `/registration` | Show «Кандидатстването е отворено.» and «Отворете формуляра». Tell people the link opens Google Forms in a new tab. For an embeddable link, place the direct link above the titled form and keep it visible while the form loads. A shortened responder URL uses the direct link. |
| After closing | «Вижте програмата» → `/program` | «Кандидатстването приключи.» Surface the confirmed next step for submitted applicants and a link to contacts. |

Use the existing Google Forms handoff. Publish the open treatment only during the announced application window, after checking that the configured responder URL is usable by the intended audience. Google Forms handles submission confirmation. The registration page explains separately how the team confirms acceptance. [Form integration](../src/google-forms.js)

### Contacts and practical information

Lead with the named contact for participants, churches and partners. Publish a selectable email address and a matching email link once the team supplies the public address. While it is pending, keep the contact’s name and role visible with a short status line.

Place «Практическа информация» on the same route at `/contacts#practical-information`. Add confirmed facts in groups for venue and directions, arrival and departure, accommodation, and access or dietary questions. Pair the venue name and full address with «Вижте упътванията». Describe specific access provisions and constraints, with the named contact nearby. Link here from About, Program and Registration so attendance information is maintained in one place.

## Visual direction

Use warm paper tones, dark green actions, large Bulgarian typography and conversational photography. Keep the schedule and the registration states visually quiet, with rules and generous spacing to support scanning.

- **Typography.** Use Sofia Sans in normal width with a system sans-serif fallback. It provides Bulgarian Cyrillic letterforms. Use 40–72 px for the About H1, 32–48 px for route titles, 28–44 px for H2, 20–24 px for H3 and 18 px body text at 1.55–1.65 line height. Keep prose near 60–68 characters per line. Use medium-weight tabular numerals for schedule times. [Typeface documentation](https://www.lettersoup.de/sofia-sans/)
- **Layout.** Use a content width up to 72 rem and page gutters of at least 16 px. At wide widths, place the opening text and action on the left and the image on the right. Stack text and action above the image on small screens. Use three, two or one column for the networks as their available width allows, with an approximately 17 rem minimum entry width where room permits. Let titles and roles wrap to their full length.
- **Imagery.** Use an approved photograph of organizers or a relevant gathering, with a caption that identifies the context where needed. Use a typographic opening on a sage field until suitable imagery is available. Keep the title, date and action as text. Use portraits when they help visitors recognize the people involved.
- **Components.** Use a filled button for the primary page action and underlined links for other destinations. Network entries use border and spacing. Schedule rows use a shared start line for the time. A brief sentence carries each event or application status.

| Role | Color and use |
| --- | --- |
| Canvas and content | Warm ivory `#FAF7F0`, white `#FFFFFF`, text `#202C2A`, secondary text `#52605B` |
| Primary action and links | Forest `#265442`, hover forest `#193D2F`, white button text |
| Program or practical information panel | Sage `#E8EFE8` with dark text |
| Provisional information | Clay tint `#F2DED0` with dark clay text `#713E2D` |
| Control outlines and focus | Outline `#767F76`, offset focus ring `#8C3D2A` |

The proposed text pairs reach 13.49:1 for primary text on ivory, 6.17:1 for secondary text on ivory, 8.64:1 for white on the primary action, and 6.64:1 for dark clay on its tint. Check actual focus, link, hover and status treatments in the rendered site. [WCAG contrast criteria](https://www.w3.org/TR/WCAG22/#contrast-minimum)

## Implementation acceptance

- A first-time visitor can identify whom the forum serves, when it takes place, and the current next step from the opening section.
- A visitor can compare all six working networks, open a shared link to a specific program day, and distinguish proposed details from confirmed ones. Direct visits, reloads and Back/Forward land on the correct route and anchor, including after the SPA reveals the relevant section.
- A candidate can read the process before opening the form. Verify the before-opening, open and closed experiences. Exercise the open state with both a full responder URL and a short link, and verify that an unavailable or invalid form configuration keeps the application action out of view.
- At 320 CSS px and at 200% text zoom, the navigation, schedule and form link remain usable. Test keyboard traversal, focus after SPA navigation, the skip link, and the direct form link. Aim for 44 px minimum height for standalone controls as a design target. Provide descriptive alt text for informative images and use the page language `bg`, with `lang` on text that needs another pronunciation. [WCAG 2.2](https://www.w3.org/TR/WCAG22/)
- Preview the site with a long network title, an unannounced speaker, a late change to a schedule row and the venue information still pending. The layout should accommodate each case with ordinary text and consistent spacing.
