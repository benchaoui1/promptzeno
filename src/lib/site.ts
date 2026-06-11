import {
  BadgeCheck,
  Boxes,
  BriefcaseBusiness,
  Brush,
  Camera,
  ChartNoAxesCombined,
  CheckCircle2,
  Clapperboard,
  FileText,
  FolderKanban,
  GalleryHorizontal,
  Images,
  Layers3,
  Library,
  LockKeyhole,
  Megaphone,
  Palette,
  PenLine,
  RefreshCcw,
  ShieldCheck,
  Sparkles,
  UsersRound,
  WandSparkles,
  Zap
} from "lucide-react";

export const siteConfig = {
  name: "Promptzeno",
  domain: "promptzeno.com",
  url: "https://promptzeno.com",
  legalName: "LOUBINETTE LLC",
  activity:
    "AI-powered platform for converting images into creative text prompts and digital content generation.",
  address: "127 N HIGGINS AVE, STE 307D #2822, MISSOULA, MT 59802, USA",
  supportEmail: "support@promptzeno.com",
  supportPhone: "+1 406 476 4656",
  supportPhoneHref: "+14064764656",
  metaTitle: "Promptzeno | AI Image to Prompt & Creative Content Generator",
  metaDescription:
    "Promptzeno is an AI-powered platform that turns images into creative prompts, captions, concepts and digital content for creators, designers and marketing teams."
};

export const navLinks = [
  { label: "Features", href: "/features" },
  { label: "Pricing", href: "/pricing" },
  { label: "Use Cases", href: "/use-cases" },
  { label: "FAQ", href: "/faq" },
  { label: "Contact", href: "/contact" }
];

export const trustPillars = [
  "Clear subscription pricing",
  "7-day first purchase refund window",
  "Uploaded image privacy controls",
  "Payment data handled by providers"
];

export const audienceLogos = [
  "Creator studios",
  "Design teams",
  "Marketing ops",
  "AI creators",
  "Commerce teams"
];

export const featureCards = [
  {
    title: "Image to Prompt AI",
    description:
      "Turn visual references into structured prompts that preserve subject, style, mood, lighting, composition and context.",
    icon: Images
  },
  {
    title: "Creative Content Generator",
    description:
      "Generate captions, campaign concepts, hooks and content angles from the same visual source.",
    icon: WandSparkles
  },
  {
    title: "Marketing Copy Assistant",
    description:
      "Convert visual direction into polished product descriptions, ad concepts and launch copy.",
    icon: Megaphone
  },
  {
    title: "Social Media Idea Generator",
    description:
      "Create channel-specific post ideas, caption variants and short-form content prompts quickly.",
    icon: Clapperboard
  },
  {
    title: "Prompt Library",
    description:
      "Save reusable prompt patterns, visual style systems and campaign-ready templates in one workspace.",
    icon: Library
  },
  {
    title: "Export & Save Workspace",
    description:
      "Organize outputs by project and export clean prompt packs for handoff, testing or production.",
    icon: FolderKanban
  },
  {
    title: "Team Collaboration",
    description:
      "Give teams one shared place to refine creative direction without losing prompt history.",
    icon: UsersRound
  },
  {
    title: "Fast AI Workflow",
    description:
      "Move from visual reference to ready-to-use creative assets in a focused, low-friction interface.",
    icon: Zap
  }
];

export const workflowSteps = [
  {
    step: "01",
    title: "Add image, text or URL",
    description: "Start with a product photo, moodboard frame, public image link or short written creative idea.",
    icon: Camera
  },
  {
    step: "02",
    title: "Choose the output model",
    description: "Select a general prompt, structured prompt or graphic design direction before generation.",
    icon: Layers3
  },
  {
    step: "03",
    title: "Generate the prompt pack",
    description: "Receive precise, editable prompt language with subject, lighting, camera, style and negative guidance.",
    icon: PenLine
  },
  {
    step: "04",
    title: "Copy, save or export",
    description: "Turn the result into captions, concepts, briefs and reusable project assets for your workflow.",
    icon: CheckCircle2
  }
];

export const styleTags = [
  "Cinematic",
  "Product Shot",
  "Fashion",
  "3D Render",
  "Anime",
  "Realistic",
  "Luxury Brand",
  "Social Media Ad"
];

export const useCases = [
  {
    title: "Content Creators",
    description: "Turn inspiration images into posts, hooks and repeatable creative prompts.",
    icon: Brush
  },
  {
    title: "Designers",
    description: "Translate visual direction into prompt language clients and tools can understand.",
    icon: Palette
  },
  {
    title: "Marketing Agencies",
    description: "Develop campaign angles, social concepts and production notes from creative references.",
    icon: BriefcaseBusiness
  },
  {
    title: "E-commerce Brands",
    description: "Generate product image prompts, listing ideas and brand-consistent copy variants.",
    icon: Boxes
  },
  {
    title: "AI Artists",
    description: "Reverse-engineer composition, atmosphere and detail into controlled prompt systems.",
    icon: GalleryHorizontal
  },
  {
    title: "Social Media Managers",
    description: "Create daily ideas, captions and platform-specific adaptations from visual assets.",
    icon: ChartNoAxesCombined
  },
  {
    title: "Freelancers",
    description: "Package prompt outputs and content concepts into professional client deliverables.",
    icon: FileText
  },
  {
    title: "Small Businesses",
    description: "Produce polished creative direction without building a large content operation.",
    icon: BadgeCheck
  }
];

export const pricingPlans = [
  {
    name: "Starter",
    monthly: 9,
    yearly: 90,
    description: "For solo creators validating ideas and making prompt packs.",
    features: [
      "120 image-to-prompt generations per month",
      "7 free trial generations for new accounts",
      "Caption and concept generation",
      "Prompt history",
      "Standard exports",
      "Email support"
    ],
    cta: "Start Starter"
  },
  {
    name: "Pro",
    monthly: 19,
    yearly: 190,
    description: "For serious creators, freelancers and repeat creative workflows.",
    featured: true,
    features: [
      "450 image-to-prompt generations per month",
      "7 free trial generations for new accounts",
      "Advanced style controls",
      "Prompt library and saved workspaces",
      "Content tabs for captions, ads and briefs",
      "Priority support"
    ],
    cta: "Start Pro"
  },
  {
    name: "Business",
    monthly: 49,
    yearly: 490,
    description: "For agencies and teams creating content across multiple clients.",
    features: [
      "1,500 image-to-prompt generations per month",
      "7 free trial generations for new accounts",
      "Shared team workspace",
      "Project organization",
      "Exportable prompt packs",
      "Billing and usage controls"
    ],
    cta: "Start Business"
  },
  {
    name: "Enterprise",
    monthly: null,
    yearly: null,
    description: "For larger teams with procurement, security and workflow needs.",
    features: [
      "Custom generation volume",
      "Workspace onboarding",
      "Commercial usage review",
      "Security and vendor documentation",
      "Dedicated support channel"
    ],
    cta: "Contact Sales"
  }
];

export const testimonials = [
  {
    quote:
      "Promptzeno makes visual direction easier to communicate. The prompt outputs are structured enough to hand to a designer or creative tool without extra cleanup.",
    name: "Maya R.",
    role: "Creative strategist"
  },
  {
    quote:
      "The workflow feels built for actual production. I can keep prompt variations, captions and campaign notes together instead of scattering them across documents.",
    name: "Jonas P.",
    role: "Freelance brand designer"
  },
  {
    quote:
      "It helps our team turn moodboards into usable creative directions. The biggest win is consistency across prompt experiments.",
    name: "Elena S.",
    role: "Marketing operations lead"
  }
];

export const faqs = [
  {
    question: "What is Promptzeno?",
    answer:
      "Promptzeno is an AI-powered SaaS platform that helps creators, designers and marketing teams convert images into creative prompts, captions, concepts and digital content ideas."
  },
  {
    question: "How does image to prompt work?",
    answer:
      "You upload an image, Promptzeno analyzes visual context such as subject, style, lighting and composition, then generates editable prompt and content options you can refine."
  },
  {
    question: "Can I cancel anytime?",
    answer:
      "Yes. Subscriptions can be cancelled at any time from account billing settings. Cancellation stops future renewals while keeping access through the paid billing period."
  },
  {
    question: "Do you offer refunds?",
    answer:
      "Promptzeno offers a 7-day refund window for a first purchase when the account is in good standing and usage has not been excessive or abusive."
  },
  {
    question: "Is my uploaded image private?",
    answer:
      "Uploaded images are used to provide the requested AI processing and account features. Promptzeno does not sell uploaded images. See the Privacy Policy for details."
  },
  {
    question: "Can teams use Promptzeno?",
    answer:
      "Yes. Business and Enterprise plans are designed for agencies, marketing teams and organizations that need shared workspaces and project organization."
  },
  {
    question: "Do you support commercial use?",
    answer:
      "Paid plans are intended for commercial creative workflows, subject to the Terms of Service, acceptable use rules and any third-party AI provider limitations."
  },
  {
    question: "How does billing work?",
    answer:
      "Plans are billed monthly or yearly depending on the option selected at checkout. Payment information is processed by payment providers and is not stored directly by Promptzeno."
  }
];

export const complianceItems = [
  {
    title: "Transparent pricing",
    description: "Plan pricing, billing frequency, cancellation and refund language are visible before signup.",
    icon: ShieldCheck
  },
  {
    title: "Responsible AI usage",
    description: "The product is positioned for creative workflows without income claims, medical claims or restricted financial promises.",
    icon: LockKeyhole
  },
  {
    title: "Clear customer support",
    description: `${siteConfig.legalName} lists a business address and support email for billing, privacy and policy requests.`,
    icon: RefreshCcw
  },
  {
    title: "Privacy-first workflow",
    description: "Uploaded images, account data, payment provider handling and cookies are explained in policy pages.",
    icon: Layers3
  }
];

export const legalPages = {
  privacy: {
    title: "Privacy Policy",
    updated: "Effective June 9, 2026",
    intro:
      "This Privacy Policy explains how Promptzeno by LOUBINETTE LLC collects, uses and protects information when you use our AI-powered image-to-prompt and creative content platform.",
    sections: [
      {
        heading: "Information we collect",
        body:
          "We may collect account details such as name, email address, login information, subscription status, support messages and basic usage information. We also process images, prompts, generated outputs and workspace content you choose to upload or create in the service."
      },
      {
        heading: "Uploaded images and AI processing",
        body:
          "Uploaded images are used to provide image analysis, prompt generation, content generation, workspace storage and related product functionality. We do not sell uploaded images. Some AI processing may be handled by infrastructure or AI service providers acting on our behalf."
      },
      {
        heading: "Cookies and analytics",
        body:
          "We may use essential cookies to keep the service secure and functional, preference cookies to remember settings and analytics cookies to understand product performance. Users can control cookies through browser settings and, where available, in-product controls."
      },
      {
        heading: "Payments",
        body:
          "Payment details are handled by third-party payment providers such as Stripe, PayPal or similar processors. Promptzeno does not directly store full card numbers or payment account credentials."
      },
      {
        heading: "How we use information",
        body:
          "We use information to operate the service, provide AI features, manage subscriptions, prevent abuse, improve product quality, respond to support requests and comply with legal obligations."
      },
      {
        heading: "Contact",
        body:
          "For privacy requests or questions, contact support@promptzeno.com or call +1 406 476 4656. Promptzeno is operated by LOUBINETTE LLC at 127 N HIGGINS AVE, STE 307D #2822, MISSOULA, MT 59802, USA."
      }
    ]
  },
  terms: {
    title: "Terms of Service",
    updated: "Effective June 9, 2026",
    intro:
      "These Terms of Service govern access to Promptzeno, an AI-powered image-to-prompt and creative content platform operated by LOUBINETTE LLC.",
    sections: [
      {
        heading: "User responsibilities",
        body:
          "You are responsible for maintaining your account security, providing accurate billing information and ensuring that images, prompts and content you upload or generate comply with applicable laws and third-party rights."
      },
      {
        heading: "Acceptable use",
        body:
          "You may not use Promptzeno for unlawful, harmful, abusive, deceptive, adult, gambling, medical diagnosis, financial investment, harassment, malware, rights-infringing or otherwise prohibited activity."
      },
      {
        heading: "Subscription billing",
        body:
          "Paid plans renew according to the billing frequency selected at checkout unless cancelled before renewal. Prices and included usage limits are shown on the Pricing page before purchase."
      },
      {
        heading: "Cancellation",
        body:
          "You may cancel a subscription at any time. Cancellation prevents future renewals and does not automatically refund past charges except as described in the Refund Policy."
      },
      {
        heading: "Intellectual property",
        body:
          "Promptzeno and its software, branding, interface and documentation are owned by LOUBINETTE LLC or its licensors. You retain rights to content you upload, subject to the permissions needed for Promptzeno to operate the service."
      },
      {
        heading: "Account rules",
        body:
          "Accounts may not be shared outside the plan terms, resold, reverse engineered, abused through automated scraping or used to bypass usage limits. We may suspend accounts that violate these Terms."
      },
      {
        heading: "Contact information",
        body:
          "For questions about these Terms, contact LOUBINETTE LLC at support@promptzeno.com, call +1 406 476 4656, or write to 127 N HIGGINS AVE, STE 307D #2822, MISSOULA, MT 59802, USA."
      }
    ]
  },
  refund: {
    title: "Refund Policy",
    updated: "Effective June 9, 2026",
    intro:
      "This Refund Policy explains how refund requests are handled for Promptzeno subscriptions and purchases.",
    sections: [
      {
        heading: "7-day first purchase window",
        body:
          "Promptzeno offers a 7-day refund window for a customer's first purchase when the request is made within 7 days of the initial transaction."
      },
      {
        heading: "How to request a refund",
        body:
          "To request a refund, email support@promptzeno.com or call +1 406 476 4656 with the account email, payment date and reason for the request. We may ask for additional information to verify the transaction."
      },
      {
        heading: "Abuse and excessive usage",
        body:
          "Refunds may be declined for accounts showing abuse, policy violations, excessive usage, attempted resale, chargeback misuse or activity inconsistent with fair use of the service."
      },
      {
        heading: "Processing time",
        body:
          "Approved refunds are submitted to the payment provider and typically take 5-10 business days to appear, depending on the provider and financial institution."
      }
    ]
  },
  cookies: {
    title: "Cookie Policy",
    updated: "Effective June 9, 2026",
    intro:
      "This Cookie Policy explains how Promptzeno may use cookies and similar technologies to operate and improve the service.",
    sections: [
      {
        heading: "Essential cookies",
        body:
          "Essential cookies support login, security, checkout, fraud prevention, session management and core website functionality. The service may not work correctly without them."
      },
      {
        heading: "Analytics cookies",
        body:
          "Analytics cookies help us understand traffic, feature usage and product performance so we can improve Promptzeno. Where required, analytics cookies are used with consent."
      },
      {
        heading: "Preference cookies",
        body:
          "Preference cookies may remember settings such as theme, region, interface preferences or cookie choices."
      },
      {
        heading: "Controlling cookies",
        body:
          "You can control cookies through your browser settings and any available cookie controls on the website. Blocking some cookies may affect product functionality. For cookie questions, contact support@promptzeno.com or call +1 406 476 4656."
      }
    ]
  }
};
