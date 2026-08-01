# PROJECT

This is the personal website of Robin Singh, an AI Agent builder

Goal- Win international clients who needs AI Agents and workflow automation. The site must show what I build and get visitors to message me on Whatsapp or book a call using the form

Primary Audience- Business Decision makers across different industries

The one Message:
When a visitor leaves my site, they should remember the projects I have done across different use cases and industries

The one Action:
The main action that I want visitors to do:
Whatsapp and book a call using the form. Whatsapp I prefer for the hero section. book a call at the contact me section at the bottom

# CURRENT STATUS

Update this section at the end of every session

Built and redesigned (session 1). Files: index.html, style.css, script.js.
Static, no build tools, opens directly by double clicking index.html.

DEPLOYMENT (session 2)
Live at https://rrobin9.github.io/Portfolio-website/ — GitHub Pages, serving
branch main from the repo root.
This folder is now a git repo wired to https://github.com/rrobin9/Portfolio-website.
Before session 2 it was not a repo at all, and the only file ever uploaded to
GitHub was an old draft of index.html, so the live page rendered unstyled.
To publish any future change: git add -A, git commit, git push. Do NOT upload
files through the GitHub web UI — that is how the CSS went missing the first time.
Note the repo is PUBLIC, and claude.md plus references/ are committed to it.

DESIGN DIRECTION — IMPORTANT
The black and white version was rejected. The current design follows the
screenshots of the earlier site that Robin shared in chat, NOT the png files
in the references folder. Those pngs are now out of date.

  Palette   cream #e8e5e0 / warm near black #14120f / red #e0322a
  Display   Baloo 2 (heavy rounded)
  Body      Poppins
  Rhythm    nav cream, hero cream, about dark, tech strip RED,
            projects cream, contact dark, footer dark

STILL TO REPLACE (search the code for "PLACEHOLDER"):
- Hero photo      -> assets/robin.jpg, swap the .frame--empty div for an <img>
- About photo     -> assets/robin-about.jpg, same swap
- All 6 project cards -> name, one line description, the problem, what I used, link
- Project images  -> assets/project-1.jpg ... project-6.jpg
- Email address   -> contact section still says your-email@example.com (2 spots)
- Social URLs     -> 4 in the contact cards + 4 in the footer, all href="#"
- Book a call form-> not connected to any backend. Add a form service action
  (Formspree / Getform / Web3Forms), then delete the form handler block at the
  bottom of script.js

DECISIONS MADE
- No animations, per the design rules. Only hover colour changes.
- Hero has two buttons (WhatsApp + Book a call) because the reference
  screenshot does. Book a call scrolls down to the form.
- Contact section keeps the book-a-call form even though the reference
  screenshot has no form, because the brief requires one.
- Projects section type runs about 4px larger than the rest of the site,
  as asked.
- Responsive checked at 1440 / 1080 / 390, no horizontal overflow.
  Project cards go 3 -> 2 -> 1, mobile nav is a hamburger under 900px.

SITE STRUCTURE:

- Navigation bar
- Hero Section
- About me Section
- Projects Section
- Contact me Section
- Footer strip(social media links)


# CONTENT

1. HERO
Your Name- ROBIN SINGH, Your Title- AI Agent Builder
Value Statement- I build production grade AI Agents that take repetitive work off your team and run on their own with little to no supervision
One primary button: Whatsapp me with redirection link to my whatsapp: +919990494272

Image- Leave a clearly marked placeholder for a photo

2. ABOUT ME

Part 1 contain a description and skills:
Contains the following description about me  I build agentic AI workflows that automate repetitive, manual and unproductive tasks of a business that eat hours every week quietly. The agentic workflows cut down costs, drive revenue and boost up your productivity. I  have worked across different industries and variety of use cases to solve their problem using AI

After description mention my Skills in bullet points- Conversational agents- Whatsapp, web chat,  enquiry handling on other platforms, appointment booking, lead qualification
Workflow automation & integrations- connecting different stacks, crm’s, emails, calendar etc.
Research and enrichment agents- pulling data from the web and api’s, structuring them
Document & knowledge systems- RAG over a company’s documents, contracts etc, Invoicing agents, internal Q& A assistants
Custom internal tools- Dashboards and app built around that agent

Part 2 contains the Tech stack that I use: 
Python/Fast Api, React, PostgreSQL, API’s, claude code, codex, cursor, antigravity, hermes agent, open claw, n8n, railway, vercel.


3. PROJECTS SECTION

6 project cards- 3 in one line. Each card will have project name, one line description, what problem did it solved, what tech stack you used, a link of the project

4. CONTACT ME SECTION
- WHATSAPP AND BOOK A CALL. WHATSAPP BUTTON TO BE INTEGRATED WITH HYPERLINK TO MY NUMBER- +919990494272. Create a sample book a call form with name, email, contact number, Specify requirements

5. FOOTER
- Social media links of github, instagram, linkedin, X (create icons for each of these, hyper links will share later on)

# DESIGN RULES
References-
I have placed all the references in the references folder of this project directory. Make sure to follow the below guide to build each section of the website according to the references:
1. Background theme- Refer to bg.png. Make sure to use the hue of Black and white light as it is in the reference. Also, most important don't over focus on the white light, it is just a small part of the theme, main focus should be on the black color
2. Hero Section- Refer to hero.png. Make sure to use the same typography and use the same weight for the font as it is in the reference. replace the text with my name which I have specified above- ROBIN SINGH
3. About me Section- Refer to the aboutme.png. I want you to take reference from there and place the content which I have mentioned according to this visual design and use check marks as it is there in the referenc. Most important you need to separate my content which is description and skills and tech stack can be placed in a strip
4. Contact.png- Refer to contact.png. I want you to follow the same design direction as it is in the reference. Just the typography needs to be changed to what we are following for the full website

5. Footer- Create a footer section visual direction on your own matching with the overall vibes of the website

Accent color- Black and white hue as it is in the bg.png
Typography- Follow hero.png
Layout- Proper spacing. One idea per section. No cluttered design. research and follow design principles

# Technical Constraints:

- Simple Static site- HTML AND CSS and minimimal Javascript only
No build tools, no frameworks, no databases and website must work by opening index.html in a browser
We will deploy this website to Github Pages, everything to static. All file paths relative and lowercase

Keep the code organised and make comments so future changes are easy to make

All Placeholders should be clearly marked in the code so that we can replace them later on

If any instruction is not clear, ask clarifying questions instead of guessing
Make sure no multiple pages, no animations, no cookie banners, no signup. Basically do not invent anything on your own like section or content. 






