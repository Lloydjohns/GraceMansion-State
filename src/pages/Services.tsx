import { Link } from "react-router-dom";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { SectionHeading } from "@/components/SectionHeading";
import { Button } from "@/components/ui/button";
import { Home, Key, Building2, Settings, TrendingUp, Users, ChevronRight } from "lucide-react";

const services = [
  {
    icon: Home,
    title: "Buying",
    description: "Find your dream home with personalized search criteria and expert guidance throughout the buying process.",
    features: [
      "Personalized property matching",
      "Market analysis & pricing guidance",
      "Negotiation support",
      "Closing coordination",
    ],
  },
  {
    icon: Key,
    title: "Selling",
    description: "Maximize your property's value with our comprehensive marketing strategies and expert pricing.",
    features: [
      "Professional photography & staging",
      "Strategic pricing analysis",
      "Multi-channel marketing",
      "Qualified buyer screening",
    ],
  },
  {
    icon: Building2,
    title: "Renting",
    description: "Whether you're looking to rent or lease your property, we connect you with the right opportunities.",
    features: [
      "Tenant screening & verification",
      "Lease preparation & review",
      "Property showcasing",
      "Market-rate analysis",
    ],
  },
  {
    icon: Settings,
    title: "Property Management",
    description: "Hands-off property ownership with our comprehensive management services.",
    features: [
      "Tenant relations & support",
      "Maintenance coordination",
      "Rent collection",
      "Financial reporting",
    ],
  },
  {
    icon: TrendingUp,
    title: "Investment Consulting",
    description: "Build your real estate portfolio with strategic investment advice and opportunities.",
    features: [
      "Market opportunity analysis",
      "ROI projections",
      "Portfolio diversification",
      "Due diligence support",
    ],
  },
  {
    icon: Users,
    title: "Relocation Services",
    description: "Seamless relocation assistance for individuals and corporations moving to new areas.",
    features: [
      "Area orientation tours",
      "School & neighborhood research",
      "Temporary housing",
      "Moving coordination",
    ],
  },
];

export default function Services() {
  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Hero */}
      <section className="pt-32 pb-20 bg-secondary">
        <div className="container mx-auto px-6">
          <SectionHeading
            tagline="Our Services"
            title="Comprehensive Real Estate Solutions"
            description="From buying and selling to property management and investment consulting, we offer a full range of services to meet your needs."
          />
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 lg:py-32">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <div
                key={index}
                className="group bg-card p-8 rounded-sm shadow-elegant transition-elegant hover:shadow-lg hover:-translate-y-1 border border-transparent hover:border-gold/20"
              >
                <div className="w-14 h-14 rounded-full bg-gradient-gold flex items-center justify-center mb-6 transition-elegant group-hover:scale-110">
                  <service.icon size={24} className="text-accent-foreground" />
                </div>
                <h3 className="font-display text-2xl font-semibold text-foreground mb-3">
                  {service.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed mb-6">
                  {service.description}
                </p>
                <ul className="space-y-2 mb-6">
                  {service.features.map((feature, i) => (
                    <li key={i} className="flex items-center gap-2 text-sm text-foreground">
                      <ChevronRight size={14} className="text-gold" />
                      {feature}
                    </li>
                  ))}
                </ul>
                <Button variant="outline" size="sm" asChild>
                  <Link to="/contact">Learn More</Link>
                </Button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-20 lg:py-32 bg-secondary">
        <div className="container mx-auto px-6">
          <SectionHeading
            tagline="Our Process"
            title="How We Work With You"
            description="A streamlined approach designed to make your real estate experience smooth and successful."
          />

          <div className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { step: "01", title: "Consultation", description: "We start by understanding your goals, timeline, and preferences." },
              { step: "02", title: "Strategy", description: "We create a customized plan tailored to your specific needs." },
              { step: "03", title: "Execution", description: "Our team works diligently to implement the strategy effectively." },
              { step: "04", title: "Success", description: "We guide you through closing and beyond, ensuring your satisfaction." },
            ].map((item, index) => (
              <div key={index} className="relative">
                <div className="text-6xl font-display font-bold text-gold/20 mb-4">
                  {item.step}
                </div>
                <h3 className="font-display text-xl font-semibold text-foreground mb-2">
                  {item.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {item.description}
                </p>
                {index < 3 && (
                  <div className="hidden lg:block absolute top-8 right-0 w-1/2 border-t-2 border-dashed border-gold/30" />
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 lg:py-32 bg-primary">
        <div className="container mx-auto px-6 text-center">
          <div className="max-w-3xl mx-auto">
            <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-primary-foreground leading-tight">
              Let's Discuss Your <span className="text-gold">Real Estate Goals</span>
            </h2>
            <p className="mt-6 text-lg text-primary-foreground/70">
              Schedule a free consultation with our team to explore how we can help you.
            </p>
            <div className="mt-10">
              <Button variant="gold" size="xl" asChild>
                <Link to="/contact">Schedule Consultation</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
