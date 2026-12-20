# Manifesto — Development Guidelines

## 1. Project Overview

- Name: Manifesto
- Tagline: Your future, in your own words.
- Repository: Manifesto
- Product: AI-powered manifestation and personal growth platform.
- Timeline: 14 days.
- Target development budget: INR 0.
- Objective: Build a functional, portfolio-ready AI application while learning the underlying technologies.

## 2. Technology Stack

- Frontend: Next.js, TypeScript
- Styling: Tailwind CSS, shadcn/ui
- Animations: Framer Motion
- Backend: Python, FastAPI
- Database: PostgreSQL via Supabase
- Authentication: Supabase Auth
- Storage: Supabase Storage
- Generative AI: Google Gemini API
- Text-to-Speech: Kokoro TTS
- Vector Search: pgvector (optional)
- Testing: Pytest, Postman
- Containerization: Docker
- Version Control: Git and GitHub
- CI/CD: GitHub Actions
- Deployment: Vercel and Render

Do not introduce additional frameworks or paid services without approval.

## 3. Brand and Design Guidelines

Manifesto should feel like a premium personal journal, not a conventional AI chatbot.

### Colour Palette

- Blush Pink: #F4DCE5
- Warm Ivory: #FCF8F2
- Dusty Rose: #C88D9D
- Pastel Peach: #F9E2D2
- Muted Sage: #DCE8D5
- Warm Cocoa: #59443E

### Typography

- Cursive handwritten typography for branding and headings.
- Clean sans-serif typography for readable interface text.
- Use properly licensed fonts.

### Design Principles

- Mobile-first responsive design.
- Apply mobile-first layouts to every current and future feature on phones, tablets and laptops. Adapt typography, spacing and layout to the available width.
- Keep controls touch-friendly and keyboard accessible. Allow natural vertical scrolling without clipping content or introducing horizontal page overflow.
- Soft pastel backgrounds.
- Rounded cards and subtle animations.
- Generous whitespace.
- Minimalistic, calming interface.
- Accessible colour contrast.
- Original design inspired by personal journals.
- Do not replicate Stella's interface.

## 4. MVP Features

- User registration and authentication.
- Personalized onboarding questionnaire.
- AI-generated manifestation stories.
- Personalized affirmations.
- Text-to-speech narration.
- Saved manifestation library.
- Personal journal.
- Basic context-aware personalization.

Ambient audio may be included if straightforward.

Advanced RAG, vision boards, conversational AI coaching and analytics are optional extensions.

## 5. Repository Architecture

Use a modular monorepo:

- frontend/ : Next.js application
- backend/ : FastAPI application
- supabase/ : Database migrations
- docs/ : Project documentation
- .github/ : CI/CD workflows

Avoid unnecessary architectural complexity.

## 6. Development Workflow

For every assigned task:

1. Inspect the existing repository.
2. Explain the proposed implementation briefly.
3. Identify files that need modification.
4. Implement only the requested functionality.
5. Validate the implementation.
   For UI changes, check phone, tablet and laptop widths, including 320, 375, 390, 768, 1024, 1280 and 1440 CSS pixels. Report any widths that still need manual verification.
6. Summarize changes and explain important code.
7. Suggest a conventional Git commit message.

Do not implement future features without approval.
Do not modify unrelated files.
Do not overwrite existing user work.

## 7. Learning Requirements

The developer is a university student learning AI
and full-stack product development.

- Keep explanations concise and practical.
- Explain unfamiliar technologies when introduced.
- Explain important architectural decisions.
- Avoid unnecessary abstractions.
- Prefer readable and maintainable code.
- Explain errors and their underlying causes.
- Include relevant interview takeaways.

## 8. Git Guidelines

Follow Conventional Commits:

- feat: new functionality
- fix: bug fixes
- docs: documentation
- chore: maintenance and setup
- refactor: code restructuring
- test: testing
- build: build configuration
- ci: CI/CD configuration
- style: formatting changes

Never automatically commit, push, merge, reset,
or force-push without explicit approval.

Maintain a genuine incremental commit history.

## 9. Security and Privacy

- Never hardcode API keys or credentials.
- Use environment variables.
- Maintain .env.example files.
- Never commit secrets or personal user data.
- Validate API requests.
- Implement authentication and authorization.
- Enable appropriate Supabase row-level security.
- Use private storage for personal audio files.
- Avoid logging sensitive journal content.
- Review AI provider data handling policies.
- Use synthetic data during development and testing.

## 10. AI Guidelines

- Maintain reusable prompt templates.
- Validate AI-generated responses.
- Handle API failures and rate limits.
- Avoid unnecessary AI API calls.
- Do not claim manifestation guarantees outcomes.
- Treat generated stories as visualization exercises.
- Keep personalization relevant and privacy-conscious.
- Do not introduce fine-tuning or complex AI
  frameworks unless explicitly required.

## 11. Project Constraints

- Prioritize free and open-source technologies.
- Verify free-tier limits before deployment.
- Keep documentation concise.
- Prioritize functionality over overengineering.
- Ask for approval before changing the technology stack.
- Never introduce paid dependencies without approval.
