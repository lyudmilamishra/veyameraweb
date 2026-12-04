---
name: veyamerawwebsitedesign
description: The prompt for designing and developing the Veyamera Advisory website, including brand positioning, target audience, core advisory services, and website structure.
model: Claude Sonnet 5.5 (copilot)
agent: agent
---

<!-- Tip: Use /create-prompt in chat to generate content with agent assistance -->

# Veyamera Advisory — Website Design and Development Brief

Act as an elite brand strategist, B2B copywriter, UX/UI designer, and senior web developer specializing in premium boutique consulting and advisory firms.

Create a sophisticated, distinctive, high-end website for **Veyamera Advisory**, an independent consulting and advisory business focused on technology, investment decisions, artificial intelligence, and business transformation.

## Brand positioning

Veyamera Advisory helps investors, business leaders, and organizations navigate complex technology decisions, evaluate risks and opportunities, and translate technological capabilities into sustainable enterprise value.

The firm should be positioned as a trusted strategic partner that bridges the gap between technology, business, and capital.

The brand should communicate:

- Intellectual depth and analytical rigor
- Independent judgment and objectivity
- Executive-level credibility
- Strategic foresight
- Commercial and technical expertise
- Discretion and trust
- Clarity in complex environments
- Forward-thinking leadership

Avoid positioning the firm as a traditional IT outsourcing company, software development agency, or generic AI consultancy.

## Target audience

Design the website to resonate with:

- Private equity firms and investment professionals
- Venture capital firms
- Corporate development and M&A teams
- CEOs, CTOs, CIOs, and executive leadership teams
- Boards of directors
- Technology companies and their founders
- Organizations navigating AI adoption and digital transformation

## Core advisory services

### Technology Due Diligence

Independent technology assessments supporting investment, acquisition, and strategic decisions.

Potential areas include:

- Technology architecture and scalability
- Engineering capabilities and organizational maturity
- Technical debt and operational risk
- Cybersecurity and technology resilience
- Product and technology roadmaps
- AI capabilities and maturity
- Technology investment requirements
- Post-acquisition value creation opportunities

### AI Strategy & Advisory

Helping organizations make informed, commercially grounded decisions about artificial intelligence.

Potential areas include:

- AI readiness and maturity assessments
- Enterprise AI strategy
- AI opportunity identification and prioritization
- Generative and agentic AI
- AI governance and risk management
- AI operating models
- Technology and vendor evaluation
- AI-enabled business transformation

### Technology Strategy & Transformation

Aligning technology investments and capabilities with strategic business objectives.

Potential areas include:

- Technology strategy and roadmaps
- Digital transformation
- Technology operating models
- Architecture and platform modernization
- Technology investment prioritization
- Engineering and product effectiveness
- Technology-enabled value creation

### Executive & Strategic Advisory

Providing independent perspectives to executives, investors, founders, and boards navigating complex technology and business decisions.

## Website structure

Create the following pages:

**1. Home**

- Powerful, concise hero headline
- Clear value proposition
- Overview of advisory capabilities
- Explanation of who the firm serves
- Differentiated advisory approach
- Featured insights
- Clear call to action

**2. About**

- The philosophy behind Veyamera Advisory
- Founder and leadership profile
- Professional expertise and experience
- Commitment to independence, rigor, and practical outcomes

**3. Advisory Services**

- Dedicated sections or individual pages for each core advisory service
- Client challenges addressed
- Scope of engagements
- Expected business outcomes
- Clear explanations of how the firm creates value

**4. Who We Serve**

- Private equity and investors
- Corporate leadership and boards
- Technology businesses
- Organizations undergoing transformation

**5. Insights**

Create an editorial thought-leadership section for articles, research, perspectives, and frameworks covering technology, AI, investment, and enterprise value creation.

**6. Contact**

Create a sophisticated, low-friction contact experience for prospective clients seeking a confidential introductory conversation.

## Visual identity and creative direction

Develop a modern, timeless, understated luxury aesthetic inspired by premium strategy consulting firms, investment advisory boutiques, and sophisticated editorial publications.

The website should feel bespoke rather than template-driven.

Use:

- Sovereign Petrol (Hex #103D42), Champagne Gold (HEX #C5A66D), Lunar Platinum (HEX #C7CDD0), Midnight Indigo (HEX #171E30), Pearl Ivory (HEX #F7F5EF) and muted Mystic Jade (#467B73)
- Elegant editorial serif typography paired with a clean contemporary sans-serif
- Generous whitespace
- Strong typographic hierarchy
- Refined geometric compositions
- Subtle architectural or abstract imagery
- Sophisticated data-inspired visual elements
- Restrained, purposeful animations
- Asymmetrical editorial layouts where appropriate

Avoid:

- Generic corporate stock photography
- Handshake and meeting-room imagery
- Robots, glowing brains, and AI clichés
- Excessive gradients or neon colors
- Overused SaaS-style layouts
- Excessive rounded cards
- Decorative elements that undermine professional credibility

## Brand voice and copywriting

The writing should be:

- Intelligent and authoritative
- Clear and concise
- Sophisticated but accessible
- Confident without arrogance
- Commercially grounded
- Insightful rather than promotional
- Appropriate for senior executives and institutional investors

Avoid generic marketing language, exaggerated claims, unnecessary jargon, and buzzwords.

Focus on the decisions clients need to make, the complexity they face, and the business outcomes they seek.

## Homepage hero direction

Use the following as an initial creative direction:

**Clarity in complexity. Confidence in what comes next.**

Independent technology, AI, and strategic advisory for investors and business leaders navigating consequential decisions.

Primary call to action: **Start a Conversation**

Secondary call to action: **Explore Our Expertise**

Develop alternative headlines if they provide stronger differentiation.

## Differentiation

Communicate Veyamera Advisory's distinctive approach through the following principles:

- Independent perspective
- Technical depth combined with commercial understanding
- Evidence-based analysis
- Strategic thinking grounded in execution realities
- Engagements tailored to the client's specific context
- Focus on long-term enterprise value rather than technology for its own sake

## Technical requirements

Build a website that is:

- Fully responsive across desktop, tablet, and mobile
- Fast-loading and performance optimized
- Accessible and aligned with WCAG 2.2 AA principles
- SEO-friendly
- Easy to maintain and update
- Structured for future expansion
- Equipped with an insights publishing capability
- Designed with secure contact forms and privacy considerations
- Built with reusable design components

Include appropriate page titles, meta descriptions, social sharing metadata, semantic HTML, and structured data where applicable.

## Deliverables

Produce:

1. Brand positioning and messaging framework
2. Website sitemap and navigation
3. Visual identity and design system
4. Complete website copy
5. High-fidelity responsive page designs
6. Functional website implementation
7. SEO recommendations
8. Launch-readiness checklist

Do not invent client names, testimonials, credentials, case studies, years of experience, performance metrics, or professional achievements. Clearly identify where verified information is required.

Before implementation, identify any essential missing information and present three differentiated creative directions. Recommend the strongest direction based on the intended audience and positioning.

The final website should establish Veyamera Advisory as a sophisticated, credible, independent advisory firm capable of supporting high-stakes technology, investment, and strategic business decisions.

## CSS 
:root {
  /* Veyamera Advisory — Brand Palette */

  --sovereign-petrol: #103D42;
  --champagne-gold: #C5A66D;
  --lunar-platinum: #C7CDD0;
  --midnight-indigo: #171E30;
  --pearl-ivory: #F7F5EF;
  --mystic-jade: #467B73;

  /* Semantic Design Tokens */

  --color-primary: var(--sovereign-petrol);
  --color-accent: var(--champagne-gold);
  --color-accent-secondary: var(--mystic-jade);
  --color-metallic: var(--lunar-platinum);

  --background-light: var(--pearl-ivory);
  --background-dark: var(--midnight-indigo);
  --background-signature: var(--sovereign-petrol);

  --text-primary: var(--midnight-indigo);
  --text-on-dark: var(--pearl-ivory);
  --text-muted-on-dark: var(--lunar-platinum);

  --button-primary-bg: var(--champagne-gold);
  --button-primary-text: var(--midnight-indigo);
}
