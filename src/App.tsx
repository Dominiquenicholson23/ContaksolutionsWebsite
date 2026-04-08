import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  ArrowRight, 
  Bot, 
  Zap, 
  Link as LinkIcon, 
  TrendingUp, 
  Settings, 
  MessageSquare, 
  Users, 
  Database, 
  CheckCircle2, 
  ChevronDown,
  Menu,
  X
} from 'lucide-react';
import { HeroGeometric, BackgroundGeometric } from './components/ui/shape-landing-hero';

export default function App() {
  return (
    <div className="min-h-screen bg-transparent text-text selection:bg-primary/30 relative">
      <BackgroundGeometric />
      <TopBanner />
      <Navbar />
      <main>
        <HeroGeometric 
          badge="Contak Solutions"
          title1="Automate Your"
          title2="Business with AI"
        />
        <CoreCapabilities />
        <Workflows />
        <Integrations />
        <PlatformOverview />
        <SignatureOffers />
        <Testimonials />
        <FAQ />
      </main>
      <Footer />
    </div>
  );
}

function TopBanner() {
  return (
    <div className="bg-white text-blue-900 py-2 px-4 text-center text-sm font-medium flex items-center justify-center gap-2">
      <span>Talk to our architects about custom AI automation deployment.</span>
      <a href="#book" className="flex items-center hover:underline font-semibold">
        Book a demo <ArrowRight className="w-4 h-4 ml-1" />
      </a>
    </div>
  );
}

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 bg-bg/80 backdrop-blur-md border-b border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-white flex items-center justify-center">
              <Bot className="w-5 h-5 text-blue-900" />
            </div>
            <span className="text-xl font-bold tracking-tight">Contak Solutions</span>
          </div>
          
          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-text/80">
            <a href="#services" className="hover:text-white transition-colors">Services</a>
            <a href="#how-it-works" className="hover:text-white transition-colors">How it Works</a>
            <a href="#offers" className="hover:text-white transition-colors">Offers</a>
            <a href="#results" className="hover:text-white transition-colors">Results</a>
          </div>

          <div className="hidden md:flex items-center gap-4">
            <a href="#login" className="text-sm font-medium text-text/80 hover:text-white transition-colors">Log in</a>
            <a href="#audit" className="bg-white hover:bg-gray-100 text-blue-900 px-4 py-2 rounded-full text-sm font-medium transition-colors">
              Get Free Audit
            </a>
          </div>

          <div className="md:hidden">
            <button onClick={() => setIsOpen(!isOpen)} className="p-2 text-text/80 hover:text-white">
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>
      
      {/* Mobile menu */}
      {isOpen && (
        <div className="md:hidden bg-surface border-b border-white/5 p-4 flex flex-col gap-4">
          <a href="#services" className="text-sm font-medium text-text/80 hover:text-white">Services</a>
          <a href="#how-it-works" className="text-sm font-medium text-text/80 hover:text-white">How it Works</a>
          <a href="#offers" className="text-sm font-medium text-text/80 hover:text-white">Offers</a>
          <a href="#audit" className="bg-white text-blue-900 px-4 py-2 rounded-full text-sm font-medium text-center">
            Get Free Audit
          </a>
        </div>
      )}
    </nav>
  );
}


function CoreCapabilities() {
  const features = [
    {
      icon: <div className="w-10 h-10 rounded-lg bg-white flex items-center justify-center"><Settings className="w-6 h-6 text-blue-900" /></div>,
      title: "Done-for-you systems",
      description: "Not just consulting — we design, build, and implement everything end-to-end."
    },
    {
      icon: <div className="w-10 h-10 rounded-lg bg-white flex items-center justify-center"><Zap className="w-6 h-6 text-blue-900" /></div>,
      title: "Fast deployment",
      description: "Custom systems built and deployed in days or weeks, not months."
    },
    {
      icon: <div className="w-10 h-10 rounded-lg bg-white flex items-center justify-center"><LinkIcon className="w-6 h-6 text-blue-900" /></div>,
      title: "Full integration",
      description: "We connect your CRMs, emails, APIs, and internal tools seamlessly."
    },
    {
      icon: <div className="w-10 h-10 rounded-lg bg-white flex items-center justify-center"><TrendingUp className="w-6 h-6 text-blue-900" /></div>,
      title: "ROI-focused",
      description: "Our primary goal is always to increase revenue, reduce costs, and save time."
    }
  ];

  return (
    <section id="services" className="py-24 border-t border-white/5 bg-transparent">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          <div>
            <div className="inline-block px-3 py-1 bg-white rounded-full text-xs font-bold tracking-widest text-blue-900 uppercase mb-4">The Problem & Solution</div>
            <h2 className="text-4xl font-bold mb-6 leading-tight">Businesses waste time on manual tasks.</h2>
            <p className="text-lg text-text/70 mb-8">
              Inefficiency slows growth. Our AI automation replaces repetitive manual work so your systems run automatically. We focus on efficiency, scalability, cost reduction, and revenue growth.
            </p>
            <a href="#audit" className="inline-flex items-center px-6 py-3 rounded-full bg-white hover:bg-gray-100 text-blue-900 font-medium transition-colors">
              Book a Call
            </a>
          </div>

          <div className="grid sm:grid-cols-2 gap-6">
            {features.map((feature, idx) => (
              <div key={idx} className="glass-panel p-6 rounded-2xl">
                <div className="mb-4">{feature.icon}</div>
                <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
                <p className="text-sm text-text/70">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Workflows() {
  return (
    <section className="py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="order-2 lg:order-1">
            {/* Abstract Flowchart Graphic */}
            <div className="glass-panel p-8 rounded-3xl relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-accent/10" />
              <div className="relative z-10 flex flex-col gap-4">
                <div className="bg-surface border border-white/10 p-4 rounded-xl flex items-center gap-4 w-3/4">
                  <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center">
                    <MessageSquare className="w-5 h-5 text-blue-900" />
                  </div>
                  <div>
                    <div className="text-sm font-semibold">Lead Captured</div>
                    <div className="text-xs text-text/50">Via Website or Social</div>
                  </div>
                </div>
                <div className="w-0.5 h-8 bg-gradient-to-b from-white/50 to-white ml-9" />
                <div className="bg-surface border border-white/10 p-4 rounded-xl flex items-center gap-4 w-full ml-8">
                  <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center">
                    <Bot className="w-5 h-5 text-blue-900" />
                  </div>
                  <div>
                    <div className="text-sm font-semibold">AI Agent Qualifies</div>
                    <div className="text-xs text-text/50">Engages and answers questions</div>
                  </div>
                </div>
                <div className="w-0.5 h-8 bg-gradient-to-b from-white to-white/50 ml-17" />
                <div className="bg-surface border border-white/10 p-4 rounded-xl flex items-center gap-4 w-3/4 ml-16">
                  <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center">
                    <Database className="w-5 h-5 text-blue-900" />
                  </div>
                  <div>
                    <div className="text-sm font-semibold">CRM Updated</div>
                    <div className="text-xs text-text/50">Meeting booked automatically</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="order-1 lg:order-2">
            <div className="inline-block px-3 py-1 bg-white rounded-full text-xs font-bold tracking-widest text-blue-900 uppercase mb-4">Our Services</div>
            <h2 className="text-4xl font-bold mb-6 leading-tight">AI Workflow Automation</h2>
            <p className="text-lg text-text/70 mb-8">
              We build intelligent systems that handle complex workflows, integrate with your stack, and scale from prototype to thousands of operations.
            </p>
            <ul className="space-y-4">
              {[
                "Automating repetitive business processes",
                "Integrating tools like CRMs, Google Sheets, APIs",
                "Eliminating manual work entirely",
                "Scalable infrastructure that grows with you"
              ].map((item, idx) => (
                <li key={idx} className="flex items-start gap-3">
                  <div className="bg-white rounded-full flex items-center justify-center w-6 h-6 shrink-0"><CheckCircle2 className="w-4 h-4 text-blue-900" /></div>
                  <span className="text-text/80">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

function Integrations() {
  const logos = [
    "Zapier", "Make", "n8n", "Salesforce", "HubSpot", "Slack", "Gmail", "Notion"
  ];

  return (
    <section className="py-24 border-y border-white/5 bg-transparent text-center">
      <div className="max-w-4xl mx-auto px-4">
        <h2 className="text-3xl font-bold mb-4">Integrate with your tech stack</h2>
        <p className="text-text/70 mb-12">
          Connect our AI agents and workflows to your existing systems with our API or prebuilt integrations.
        </p>
        
        <div className="flex flex-wrap justify-center gap-6">
          {logos.map((logo, idx) => (
            <div key={idx} className="glass-panel px-6 py-4 rounded-xl text-lg font-semibold text-text/60 hover:text-white transition-colors cursor-default">
              {logo}
            </div>
          ))}
        </div>
        
        <div className="mt-12">
          <a href="#contact" className="inline-flex items-center px-6 py-3 rounded-full bg-white hover:bg-gray-100 text-blue-900 font-medium transition-colors gap-2">
            View all integrations <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </div>
    </section>
  );
}

function PlatformOverview() {
  const services = [
    {
      title: "AI Agents & Chatbots",
      desc: "Sales agents, customer support bots, internal assistants, and knowledge-based AI systems."
    },
    {
      title: "Lead Generation Systems",
      desc: "Cold outreach automation, data scraping & enrichment, email & LinkedIn automation."
    },
    {
      title: "CRM & Business Automation",
      desc: "Pipeline automation, follow-ups & reminders, and customer journey automation."
    },
    {
      title: "Custom AI Solutions",
      desc: "Tailored systems for each business with AI integrations across departments."
    }
  ];

  return (
    <section id="how-it-works" className="py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-3 gap-12">
          <div className="lg:col-span-1">
            <div className="inline-block px-3 py-1 bg-white rounded-full text-xs font-bold tracking-widest text-blue-900 uppercase mb-4">How It Works</div>
            <h2 className="text-3xl font-bold mb-6">Production-ready AI systems</h2>
            <p className="text-text/70 mb-8">
              We follow a proven 4-step process to transform your business operations.
            </p>
            <div className="space-y-6">
              {['Audit', 'Build', 'Deploy', 'Scale'].map((step, idx) => (
                <div key={idx} className="flex items-center gap-4">
                  <div className="w-8 h-8 rounded-full bg-white text-blue-900 flex items-center justify-center font-bold text-sm">
                    {idx + 1}
                  </div>
                  <span className="font-semibold text-lg">{step}</span>
                </div>
              ))}
            </div>
          </div>
          
          <div className="lg:col-span-2 grid sm:grid-cols-2 gap-6">
            {services.map((service, idx) => (
              <div key={idx} className="glass-panel p-8 rounded-2xl hover:bg-surface/80 transition-colors">
                <h3 className="text-xl font-bold mb-3">{service.title}</h3>
                <p className="text-text/70">{service.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function SignatureOffers() {
  const offers = [
    {
      title: "AI Automation System Setup",
      desc: "Full business automation in 30–60 days.",
      features: ["Workflow audit", "Custom integration", "Process elimination", "Team training"]
    },
    {
      title: "AI Sales System",
      desc: "Automated lead generation + outreach + follow-up.",
      features: ["Data scraping", "Cold outreach bots", "CRM pipeline sync", "Meeting booking"]
    },
    {
      title: "AI Customer Support Agent",
      desc: "24/7 chatbot handling inquiries.",
      features: ["Knowledge base training", "Human handoff", "Multi-channel support", "Analytics dashboard"]
    },
    {
      title: "AI Internal Ops System",
      desc: "Automates admin, HR, reporting.",
      features: ["Document processing", "Employee onboarding", "Automated reporting", "Slack/Teams integration"]
    }
  ];

  return (
    <section id="offers" className="py-24 bg-transparent border-y border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl font-bold mb-6">Signature Offers</h2>
          <p className="text-lg text-text/70">
            Tailored packages designed to solve specific business bottlenecks and drive immediate ROI.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {offers.map((offer, idx) => (
            <div key={idx} className="glass-panel p-8 rounded-2xl flex flex-col">
              <h3 className="text-xl font-bold mb-2">{offer.title}</h3>
              <p className="text-sm text-text/70 mb-6 flex-grow">{offer.desc}</p>
              <ul className="space-y-3 mb-8">
                {offer.features.map((feature, fIdx) => (
                  <li key={fIdx} className="flex items-start gap-2 text-sm text-text/80">
                    <div className="bg-white rounded-full flex items-center justify-center w-4 h-4 shrink-0 mt-0.5"><CheckCircle2 className="w-3 h-3 text-blue-900" /></div>
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
              <a href="#contact" className="w-full py-3 rounded-xl bg-surface border border-white/10 hover:bg-white/5 text-center font-medium transition-colors">
                Learn More
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Testimonials() {
  const results = [
    { metric: "40hrs+", label: "Time saved per week per employee" },
    { metric: "3x", label: "Increase in lead generation volume" },
    { metric: "60%", label: "Reduction in operational costs" }
  ];

  return (
    <section id="results" className="py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-4xl font-bold mb-6">Trusted by modern operations teams</h2>
        <p className="text-lg text-text/70 mb-16 max-w-2xl mx-auto">
          From daily scheduling to complex workflows, Contak Solutions helps teams move faster and serve customers better.
        </p>

        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {results.map((res, idx) => (
            <div key={idx} className="glass-panel p-8 rounded-2xl">
              <div className="text-5xl font-bold text-gradient mb-4">{res.metric}</div>
              <div className="text-text/80 font-medium">{res.label}</div>
            </div>
          ))}
        </div>
        
        <div className="glass-panel p-12 rounded-3xl max-w-4xl mx-auto relative overflow-hidden">
           <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 blur-[80px] rounded-full pointer-events-none" />
           <p className="text-2xl md:text-3xl font-medium leading-relaxed mb-8 relative z-10">
             "We were able to triple our call volume with the same number of staff. The AI systems handle all the initial qualification, and our team only talks to hot leads."
           </p>
           <div className="flex items-center justify-center gap-4 relative z-10">
             <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center text-blue-900 font-bold text-xl">
               R
             </div>
             <div className="text-left">
               <div className="font-bold">Rachel M.</div>
               <div className="text-sm text-text/60">Mid-Market User</div>
             </div>
           </div>
        </div>
      </div>
    </section>
  );
}

function FAQ() {
  const faqs = [
    { q: "What is an AI Automation Agency?", a: "We help businesses replace repetitive manual work with AI systems, build AI agents, and integrate tools to increase revenue while reducing costs." },
    { q: "How quickly can I get started?", a: "Our signature systems are typically built and deployed in 30-60 days, depending on complexity." },
    { q: "Do I need a developer to use your systems?", a: "No. We build done-for-you systems. We handle all the technical implementation, integration, and training." },
    { q: "What tools do you integrate with?", a: "We integrate with almost any modern software that has an API, including CRMs (Salesforce, HubSpot), communication tools (Slack, Teams), and workflow platforms (Zapier, Make)." }
  ];

  return (
    <section className="py-24 bg-transparent border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16">
          <div>
            <h2 className="text-4xl font-bold mb-6">Your questions, answered</h2>
            <p className="text-lg text-text/70">
              Everything you need to know about building, deploying, and scaling AI systems with Contak Solutions.
            </p>
          </div>
          <div className="space-y-4">
            {faqs.map((faq, idx) => (
              <details key={idx} className="group glass-panel rounded-xl overflow-hidden">
                <summary className="flex items-center justify-between p-6 cursor-pointer font-semibold text-lg list-none">
                  {faq.q}
                  <ChevronDown className="w-5 h-5 text-text/50 group-open:rotate-180 transition-transform" />
                </summary>
                <div className="px-6 pb-6 text-text/70">
                  {faq.a}
                </div>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-transparent border-t border-white/5 pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8 mb-16">
          <div className="col-span-2 lg:col-span-2">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-8 h-8 rounded-lg bg-white flex items-center justify-center">
                <Bot className="w-5 h-5 text-blue-900" />
              </div>
              <span className="text-xl font-bold tracking-tight">Contak Solutions</span>
            </div>
            <p className="text-text/60 mb-6 max-w-sm">
              Empowering businesses with intelligent automation that reduces workload, increases output, and drives scalable growth.
            </p>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4">Services</h4>
            <ul className="space-y-3 text-sm text-text/60">
              <li><a href="#" className="hover:text-white transition-colors">Workflow Automation</a></li>
              <li><a href="#" className="hover:text-white transition-colors">AI Agents</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Lead Generation</a></li>
              <li><a href="#" className="hover:text-white transition-colors">CRM Automation</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4">Company</h4>
            <ul className="space-y-3 text-sm text-text/60">
              <li><a href="#" className="hover:text-white transition-colors">About Us</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Case Studies</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Blog</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Contact</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Legal</h4>
            <ul className="space-y-3 text-sm text-text/60">
              <li><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Terms of Service</a></li>
            </ul>
          </div>
        </div>
        
        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-text/50">
          <div>© {new Date().getFullYear()} Contak Solutions. All rights reserved.</div>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-green-500"></div>
            System Status: All systems operational
          </div>
        </div>
      </div>
    </footer>
  );
}
