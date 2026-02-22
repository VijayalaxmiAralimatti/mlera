"use client";

import { FloatingIconsHero } from "@/components/ui/floating-icons-hero-section";

// --- MLera ML / Tech Icon SVGs ---

const IconPython = (props) => (
  <svg {...props} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M11.914 2C7.395 2 7.633 3.978 7.633 3.978l.005 2.078h4.354v.624H5.913S3 6.334 3 10.913c0 4.58 2.538 4.42 2.538 4.42h1.517v-2.126s-.082-2.538 2.496-2.538h4.308s2.414.039 2.414-2.335V4.37S16.695 2 11.914 2zm-2.402 1.393a.79.79 0 1 1 0 1.581.79.79 0 0 1 0-1.581z" fill="#3776AB"/>
    <path d="M12.086 22c4.519 0 4.281-1.978 4.281-1.978l-.005-2.078h-4.354v-.624h6.079S21 17.666 21 13.087c0-4.58-2.538-4.42-2.538-4.42h-1.517v2.126s.082 2.538-2.496 2.538h-4.308s-2.414-.039-2.414 2.335v3.964S7.305 22 12.086 22zm2.402-1.393a.79.79 0 1 1 0-1.581.79.79 0 0 1 0 1.581z" fill="#FFD43B"/>
  </svg>
);

const IconBrain = (props) => (
  <svg {...props} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M12 3C9.5 3 7.5 5 7.5 7.5c0 .5.1 1 .3 1.5C6.2 9.5 5 11 5 12.8c0 1.4.7 2.6 1.8 3.4C6.3 17 6 18 6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2 0-1-.3-2-.8-2.8 1.1-.8 1.8-2 1.8-3.4 0-1.8-1.2-3.3-2.8-3.8.2-.5.3-1 .3-1.5C16.5 5 14.5 3 12 3z" fill="#8B5CF6" opacity="0.85"/>
    <circle cx="9.5" cy="10.5" r="1" fill="white"/>
    <circle cx="14.5" cy="10.5" r="1" fill="white"/>
    <path d="M9 14.5c.8.7 1.9 1 3 1s2.2-.3 3-1" stroke="white" strokeWidth="1.2" strokeLinecap="round"/>
  </svg>
);

const IconNeuralNet = (props) => (
  <svg {...props} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="4" cy="8" r="2" fill="#6366F1"/>
    <circle cx="4" cy="16" r="2" fill="#6366F1"/>
    <circle cx="12" cy="5" r="2" fill="#818CF8"/>
    <circle cx="12" cy="12" r="2" fill="#818CF8"/>
    <circle cx="12" cy="19" r="2" fill="#818CF8"/>
    <circle cx="20" cy="9" r="2" fill="#4F46E5"/>
    <circle cx="20" cy="15" r="2" fill="#4F46E5"/>
    <line x1="6" y1="8" x2="10" y2="5" stroke="#C7D2FE" strokeWidth="1"/>
    <line x1="6" y1="8" x2="10" y2="12" stroke="#C7D2FE" strokeWidth="1"/>
    <line x1="6" y1="8" x2="10" y2="19" stroke="#C7D2FE" strokeWidth="1"/>
    <line x1="6" y1="16" x2="10" y2="5" stroke="#C7D2FE" strokeWidth="1"/>
    <line x1="6" y1="16" x2="10" y2="12" stroke="#C7D2FE" strokeWidth="1"/>
    <line x1="6" y1="16" x2="10" y2="19" stroke="#C7D2FE" strokeWidth="1"/>
    <line x1="14" y1="5" x2="18" y2="9" stroke="#C7D2FE" strokeWidth="1"/>
    <line x1="14" y1="5" x2="18" y2="15" stroke="#C7D2FE" strokeWidth="1"/>
    <line x1="14" y1="12" x2="18" y2="9" stroke="#C7D2FE" strokeWidth="1"/>
    <line x1="14" y1="12" x2="18" y2="15" stroke="#C7D2FE" strokeWidth="1"/>
    <line x1="14" y1="19" x2="18" y2="9" stroke="#C7D2FE" strokeWidth="1"/>
    <line x1="14" y1="19" x2="18" y2="15" stroke="#C7D2FE" strokeWidth="1"/>
  </svg>
);

const IconDataChart = (props) => (
  <svg {...props} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="3" y="14" width="4" height="7" rx="1" fill="#34D399"/>
    <rect x="8.5" y="10" width="4" height="11" rx="1" fill="#10B981"/>
    <rect x="14" y="6" width="4" height="15" rx="1" fill="#059669"/>
    <path d="M3 5l4 4 4-2 4-4 4 2" stroke="#6EE7B7" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const IconScatter = (props) => (
  <svg {...props} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="6" cy="18" r="1.5" fill="#F59E0B"/>
    <circle cx="10" cy="13" r="1.5" fill="#F59E0B"/>
    <circle cx="14" cy="9" r="2" fill="#FBBF24"/>
    <circle cx="18" cy="5" r="1.5" fill="#F59E0B"/>
    <circle cx="8" cy="16" r="1" fill="#FDE68A"/>
    <circle cx="16" cy="12" r="1" fill="#FDE68A"/>
    <path d="M4 20h16M4 4v16" stroke="#D1D5DB" strokeWidth="1.2" strokeLinecap="round"/>
    <path d="M5 18L19 4" stroke="#FCD34D" strokeWidth="1" strokeDasharray="2 2"/>
  </svg>
);

const IconCode = (props) => (
  <svg {...props} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="2" y="4" width="20" height="16" rx="3" fill="#1E293B"/>
    <path d="M8 9l-3 3 3 3" stroke="#60A5FA" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M16 9l3 3-3 3" stroke="#60A5FA" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M13 8l-2 8" stroke="#34D399" strokeWidth="1.8" strokeLinecap="round"/>
  </svg>
);

const IconJupyter = (props) => (
  <svg {...props} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M12 3C7.03 3 3 7.03 3 12s4.03 9 9 9 9-4.03 9-9-4.03-9-9-9z" fill="white" stroke="#F37626" strokeWidth="2"/>
    <path d="M7 12c0-2.76 2.24-5 5-5s5 2.24 5 5-2.24 5-5 5-5-2.24-5-5z" fill="#F37626" opacity="0.15"/>
    <circle cx="12" cy="7" r="1.5" fill="#F37626"/>
    <circle cx="17" cy="15" r="1.5" fill="#F37626"/>
    <circle cx="7" cy="15" r="1.5" fill="#9C9C9C"/>
  </svg>
);

const IconTensorFlow = (props) => (
  <svg {...props} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M12 2L3 7v5l9 5 9-5V7L12 2z" fill="#FF6F00"/>
    <path d="M3 12v5l9 5V17L3 12z" fill="#FF8F00"/>
    <path d="M21 12v5l-9 5V17l9-5z" fill="#FFA000"/>
    <path d="M12 2v10l9-5L12 2z" fill="#FFC107" opacity="0.8"/>
  </svg>
);

const IconGitHub = (props) => (
  <svg {...props} viewBox="0 0 24 24" fill="#1E293B" xmlns="http://www.w3.org/2000/svg">
    <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/>
  </svg>
);

const IconBook = (props) => (
  <svg {...props} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M4 4h7a4 4 0 0 1 4 4v12a3 3 0 0 0-3-3H4V4z" fill="#EDE9FE"/>
    <path d="M20 4h-7a4 4 0 0 0-4 4v12a3 3 0 0 1 3-3h8V4z" fill="#DDD6FE"/>
    <path d="M4 4h7a4 4 0 0 1 4 4v12a3 3 0 0 0-3-3H4V4z" stroke="#7C3AED" strokeWidth="1.5"/>
    <path d="M20 4h-7a4 4 0 0 0-4 4v12a3 3 0 0 1 3-3h8V4z" stroke="#7C3AED" strokeWidth="1.5"/>
  </svg>
);

const IconMatrix = (props) => (
  <svg {...props} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="3" y="3" width="5" height="5" rx="1" fill="#BFDBFE"/>
    <rect x="9.5" y="3" width="5" height="5" rx="1" fill="#93C5FD"/>
    <rect x="16" y="3" width="5" height="5" rx="1" fill="#60A5FA"/>
    <rect x="3" y="9.5" width="5" height="5" rx="1" fill="#93C5FD"/>
    <rect x="9.5" y="9.5" width="5" height="5" rx="1" fill="#3B82F6"/>
    <rect x="16" y="9.5" width="5" height="5" rx="1" fill="#93C5FD"/>
    <rect x="3" y="16" width="5" height="5" rx="1" fill="#60A5FA"/>
    <rect x="9.5" y="16" width="5" height="5" rx="1" fill="#93C5FD"/>
    <rect x="16" y="16" width="5" height="5" rx="1" fill="#BFDBFE"/>
  </svg>
);

const IconCPU = (props) => (
  <svg {...props} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="6" y="6" width="12" height="12" rx="2" fill="#E0E7FF" stroke="#6366F1" strokeWidth="1.5"/>
    <rect x="8.5" y="8.5" width="7" height="7" rx="1" fill="#6366F1"/>
    <line x1="9" y1="3" x2="9" y2="6" stroke="#6366F1" strokeWidth="1.5" strokeLinecap="round"/>
    <line x1="12" y1="3" x2="12" y2="6" stroke="#6366F1" strokeWidth="1.5" strokeLinecap="round"/>
    <line x1="15" y1="3" x2="15" y2="6" stroke="#6366F1" strokeWidth="1.5" strokeLinecap="round"/>
    <line x1="9" y1="18" x2="9" y2="21" stroke="#6366F1" strokeWidth="1.5" strokeLinecap="round"/>
    <line x1="12" y1="18" x2="12" y2="21" stroke="#6366F1" strokeWidth="1.5" strokeLinecap="round"/>
    <line x1="15" y1="18" x2="15" y2="21" stroke="#6366F1" strokeWidth="1.5" strokeLinecap="round"/>
    <line x1="3" y1="9" x2="6" y2="9" stroke="#6366F1" strokeWidth="1.5" strokeLinecap="round"/>
    <line x1="3" y1="12" x2="6" y2="12" stroke="#6366F1" strokeWidth="1.5" strokeLinecap="round"/>
    <line x1="3" y1="15" x2="6" y2="15" stroke="#6366F1" strokeWidth="1.5" strokeLinecap="round"/>
    <line x1="18" y1="9" x2="21" y2="9" stroke="#6366F1" strokeWidth="1.5" strokeLinecap="round"/>
    <line x1="18" y1="12" x2="21" y2="12" stroke="#6366F1" strokeWidth="1.5" strokeLinecap="round"/>
    <line x1="18" y1="15" x2="21" y2="15" stroke="#6366F1" strokeWidth="1.5" strokeLinecap="round"/>
  </svg>
);

const IconDecisionTree = (props) => (
  <svg {...props} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="12" cy="4" r="2" fill="#10B981"/>
    <circle cx="6" cy="12" r="2" fill="#34D399"/>
    <circle cx="18" cy="12" r="2" fill="#34D399"/>
    <circle cx="3" cy="19" r="1.5" fill="#6EE7B7"/>
    <circle cx="9" cy="19" r="1.5" fill="#6EE7B7"/>
    <circle cx="15" cy="19" r="1.5" fill="#6EE7B7"/>
    <circle cx="21" cy="19" r="1.5" fill="#6EE7B7"/>
    <line x1="12" y1="6" x2="6" y2="10" stroke="#A7F3D0" strokeWidth="1.5"/>
    <line x1="12" y1="6" x2="18" y2="10" stroke="#A7F3D0" strokeWidth="1.5"/>
    <line x1="6" y1="14" x2="3" y2="17.5" stroke="#A7F3D0" strokeWidth="1.5"/>
    <line x1="6" y1="14" x2="9" y2="17.5" stroke="#A7F3D0" strokeWidth="1.5"/>
    <line x1="18" y1="14" x2="15" y2="17.5" stroke="#A7F3D0" strokeWidth="1.5"/>
    <line x1="18" y1="14" x2="21" y2="17.5" stroke="#A7F3D0" strokeWidth="1.5"/>
  </svg>
);

const IconNumPy = (props) => (
  <svg {...props} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M12 3L3 8v8l9 5 9-5V8L12 3z" fill="#4DABCF" opacity="0.12"/>
    <path d="M12 3L3 8l9 5 9-5L12 3z" fill="#4DABCF"/>
    <path d="M3 8v8l9 5V13L3 8z" fill="#013243"/>
    <path d="M21 8v8l-9 5V13l9-5z" fill="#4DABCF" opacity="0.7"/>
  </svg>
);

const IconGradDescent = (props) => (
  <svg {...props} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M3 6 Q6 4 8 10 Q10 16 12 14 Q14 12 16 8 Q18 4 21 6" stroke="#F472B6" strokeWidth="2" strokeLinecap="round" fill="none"/>
    <circle cx="14.5" cy="8.8" r="2" fill="#EC4899"/>
    <path d="M14.5 10.8 L17 16" stroke="#EC4899" strokeWidth="1.5" strokeLinecap="round"/>
    <path d="M15 16.5 L17.5 14.5 L18.5 17.5" stroke="#EC4899" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const IconTransformer = (props) => (
  <svg {...props} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="3" y="3" width="4" height="4" rx="1" fill="#F0ABFC"/>
    <rect x="10" y="3" width="4" height="4" rx="1" fill="#E879F9"/>
    <rect x="17" y="3" width="4" height="4" rx="1" fill="#D946EF"/>
    <rect x="3" y="17" width="4" height="4" rx="1" fill="#A855F7"/>
    <rect x="10" y="17" width="4" height="4" rx="1" fill="#9333EA"/>
    <rect x="17" y="17" width="4" height="4" rx="1" fill="#7C3AED"/>
    <rect x="8" y="10" width="8" height="4" rx="1.5" fill="#C026D3"/>
    <line x1="5" y1="7" x2="9" y2="10" stroke="#F0ABFC" strokeWidth="1"/>
    <line x1="12" y1="7" x2="12" y2="10" stroke="#F0ABFC" strokeWidth="1"/>
    <line x1="19" y1="7" x2="15" y2="10" stroke="#F0ABFC" strokeWidth="1"/>
    <line x1="5" y1="17" x2="9" y2="14" stroke="#D8B4FE" strokeWidth="1"/>
    <line x1="12" y1="17" x2="12" y2="14" stroke="#D8B4FE" strokeWidth="1"/>
    <line x1="19" y1="17" x2="15" y2="14" stroke="#D8B4FE" strokeWidth="1"/>
  </svg>
);

// 16 ML-themed icons spread around the hero
const mleraIcons = [
  { id: 1, icon: IconPython, className: "top-[10%] left-[8%]" },
  { id: 2, icon: IconBrain, className: "top-[18%] right-[7%]" },
  { id: 3, icon: IconNeuralNet, className: "top-[78%] left-[9%]" },
  { id: 4, icon: IconDataChart, className: "bottom-[9%] right-[9%]" },
  { id: 5, icon: IconGitHub, className: "top-[4%] left-[28%]" },
  { id: 6, icon: IconScatter, className: "top-[4%] right-[28%]" },
  { id: 7, icon: IconCode, className: "bottom-[7%] left-[23%]" },
  { id: 8, icon: IconTensorFlow, className: "top-[38%] left-[4%]" },
  { id: 9, icon: IconJupyter, className: "top-[72%] right-[23%]" },
  { id: 10, icon: IconBook, className: "top-[88%] left-[68%]" },
  { id: 11, icon: IconMatrix, className: "top-[48%] right-[4%]" },
  { id: 12, icon: IconNumPy, className: "top-[55%] left-[3%]" },
  { id: 13, icon: IconDecisionTree, className: "top-[3%] left-[53%]" },
  { id: 14, icon: IconGradDescent, className: "bottom-[3%] right-[43%]" },
  { id: 15, icon: IconCPU, className: "top-[24%] right-[18%]" },
  { id: 16, icon: IconTransformer, className: "top-[60%] left-[28%]" },
];

export default function Hero() {
  return (
    <FloatingIconsHero
      title="Machine Learning — taught as a clear, guided path."
      subtitle="MLera structures ML learning into short paths, interactive practice, and a built-in lexicon so beginners become confident builders faster."
      ctaText="Get Early Access"
      ctaHref="#cta"
      secondaryCta={{ label: "View Demo", href: "#showcase" }}
      icons={mleraIcons}
    />
  );
}

