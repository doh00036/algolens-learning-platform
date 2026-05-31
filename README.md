# AlgoLens

AlgoLens is a website-first learning platform for algorithms and data structures. Its goal is to make algorithms easier to understand through visual lessons, practical coding, and real-world examples from software systems, AI, and game development.

## What Has Been Built So Far

The current version is a working `Next.js` website scaffold with:

- a branded homepage
- a topics/library page
- category pages for the main learning pillars
- lesson detail pages
- a learning paths page
- a practice hub with searchable exercises
- an about page
- shared structured content for the first lesson set
- multi-language reference solutions and lesson snippets (TypeScript, Python, Java, C#)
- lesson quizzes with saved best score (local browser storage)
- lesson feedback widget (local browser storage)
- responsive UI styling with `Tailwind CSS`

Current implemented lesson set:

- Arrays
- Stacks
- Queues
- Binary Search
- Hash Tables
- Sorting Basics
- Trees
- Graphs
- Recursion
- Dynamic Programming Intro
- Decision Trees in AI
- Pathfinding in Games

Main project structure:

- [app](C:/Users/DOĞA/OneDrive/Belgeler/New%20project/app)
- [components](C:/Users/DOĞA/OneDrive/Belgeler/New%20project/components)
- [data/site.ts](C:/Users/DOĞA/OneDrive/Belgeler/New%20project/data/site.ts)

## Tech Stack

- `Next.js`
- `TypeScript`
- `React`
- `Tailwind CSS`

## Run Locally

```bash
npm install
npm run dev
```

Production check:

```bash
npm run build
```

## Deploy

For deployment, set:

```bash
NEXT_PUBLIC_SITE_URL=https://your-domain.com
```

Recommended deployment flow:

```bash
npm install
npm run build
npm run start
```

This project is ready for platforms that support `Next.js`, such as `Vercel`.

## The 20-Step Product Blueprint

### 1. Positioning

AlgoLens is a website that teaches algorithms and data structures through visual lessons, real-world systems, coding practice, AI examples, and game development examples.

Short version:

`Learn algorithms by seeing where they are actually used.`

### 2. Target Audience

Primary audience:

- CS students
- self-taught developers
- junior programmers
- interview-prep learners

Secondary audience:

- AI-curious learners
- beginner game developers
- developers who want a practical understanding of DSA

### 3. Core Problem and Value Proposition

Problem:

Most algorithm resources feel abstract, dry, and memorization-heavy.

Value proposition:

AlgoLens helps users truly understand algorithms through:

- simple explanations
- visual walkthroughs
- real-world examples
- code examples
- practice prompts

Core promise:

`Understand algorithms, not just memorize them.`

### 4. Core Content Pillars

- DSA Fundamentals
- Algorithms in Real-World Systems
- Interview Prep With Understanding
- Algorithms for AI and Game Development

Launch focus:

- DSA Fundamentals
- Real-World Systems

### 5. Lesson Format

Every lesson should follow the same structure:

- what it is
- how it works
- why it matters
- code example
- practice
- key takeaway

Teaching style:

- intuition before theory
- beginner-friendly
- visual-first
- practical and clear

### 6. MVP Scope

The first version of AlgoLens should include:

- homepage
- topic browsing
- category pages
- lesson template
- about page
- simple practice
- basic visuals
- code examples
- mobile-friendly layout

The first version should avoid:

- full user accounts
- complex dashboards
- advanced gamification
- heavy backend features

### 7. Homepage Structure

The homepage should answer:

- what is this
- who is it for
- why is it different
- what can I explore first

Homepage sections:

- hero
- value strip
- problem section
- content pillars
- how learning works
- featured lessons
- why AlgoLens is different
- mission
- final CTA

### 8. Sitemap

Version 1 sitemap:

- Home
- Topics
- DSA Fundamentals
- Real-World Systems
- Interview Prep
- AI and Game Dev
- Lesson Page
- About
- Practice
- Learning Paths

### 9. First Lessons

Recommended first roadmap:

- Arrays
- Stacks
- Queues
- Hash Tables
- Binary Search
- Sorting Basics
- Trees
- Graphs
- Recursion
- Dynamic Programming Intro
- Pathfinding in Games
- Decision Trees in AI

Implemented so far:

- Arrays
- Stacks
- Queues
- Binary Search
- Hash Tables
- Sorting Basics
- Trees
- Graphs
- Recursion
- Dynamic Programming Intro
- Decision Trees in AI
- Pathfinding in Games

### 10. Name and Branding

Chosen brand name:

`AlgoLens`

Tagline:

`Learn algorithms by seeing where they are actually used.`

Brand feel:

- friendly
- practical
- visual
- modern

### 11. Visual Identity

Visual direction:

- clean
- modern
- slightly playful
- approachable
- technically sharp

Color direction:

- deep teal
- amber
- off-white
- dark slate

UI style:

- strong card layouts
- soft gradients
- clear spacing
- visual learning cues

### 12. V1 Features and User Flow

Core user flow:

- user lands on homepage
- understands the concept
- opens a topic or path
- enters a lesson
- learns through explanation and visuals
- reviews code
- tries practice
- continues to another lesson

Core features:

- homepage
- topic browsing
- category pages
- lesson pages
- code examples
- practice prompts
- related navigation

### 13. Content Style and Writing Rules

AlgoLens content should feel:

- clear
- friendly
- practical
- intelligent
- not intimidating

Rules:

- explain simply first
- intuition before theory
- always connect to a use case
- avoid dry academic wording
- teach understanding instead of memorization

### 14. Tech Stack and Build Approach

Chosen stack for the current site:

- `Next.js`
- `TypeScript`
- `Tailwind CSS`

Original roadmap direction also included:

- `MDX` for lesson content later
- richer visual and motion components later

Build philosophy:

`Start as a fast, content-first website and expand once the teaching experience feels strong.`

### 15. MVP Development Roadmap

Planned execution order:

1. project foundation
2. core pages
3. first lesson set
4. visuals and practice enhancements
5. second lesson wave
6. launch polish

Completed so far:

- project setup
- core pages
- first lesson structure
- first lesson set
- working build verification

### 16. First Launch Definition

The first public launch should be:

- polished
- focused
- easy to understand
- small but valuable

Launch target:

- homepage
- topics page
- category pages
- lesson template
- about page
- first 5 high-quality lessons

The current build is close to that shape and already includes one additional signature lesson: `Pathfinding in Games`.

### 17. Early Growth Strategy

Early channels:

- SEO through lesson content
- shareable visual educational content
- developer and learner communities
- later blog or video expansion

Main idea:

`Each lesson should be both a learning asset and a discovery asset.`

### 18. Monetization

Recommended model:

`Freemium`

Free tier:

- foundational public lessons
- topic browsing
- lightweight practice

Paid later:

- advanced learning paths
- premium practice
- deeper interview content
- AI and game-dev specializations

### 19. Long-Term Vision

Long-term goal:

AlgoLens should become a leading visual learning platform where people deeply understand algorithms through practical examples from software, AI, and game development.

Core mission:

`Make algorithms less intimidating and more meaningful.`

### 20. Unified Product Blueprint

AlgoLens is a practical, visual, beginner-friendly algorithm learning platform.

It is built around:

- strong teaching clarity
- real-world examples
- visual understanding
- structured lessons
- modern but approachable design

The product starts as a website-first learning experience and can later expand into:

- more lessons
- richer visuals
- interactive simulations
- better practice
- premium learning paths
- possible mobile support later

## Current Status Summary

The repository now contains a real working first version of AlgoLens, not just planning notes. It already reflects the product direction from the 20 steps:

- the brand is set
- the homepage is built
- the navigation structure exists
- the core topic model exists
- the lesson experience exists
- the first lessons are in place
- the project builds successfully

## Recommended Next Steps

The best next tasks are:

1. move lesson content into `MDX` or another content-friendly format
2. add the next lesson batch: Sorting, Trees, Graphs, Recursion, Dynamic Programming, Decision Trees
3. improve visuals inside lesson pages
4. add search and filtering on the topics page
5. prepare deployment
