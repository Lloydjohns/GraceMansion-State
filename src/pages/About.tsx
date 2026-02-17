import { Link } from "react-router-dom";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { SectionHeading } from "@/components/SectionHeading";
import { Button } from "@/components/ui/button";
import { Target, Eye, Award, Users } from "lucide-react";

import team1 from "@/assets/team-1.jpg";
import team2 from "@/assets/team-2.jpg";
import team3 from "@/assets/team-3.jpg";

const teamMembers = [
  {
    name: "Sarah Mitchell",
    role: "Founder & CEO",
    image: team1,
    bio: "With over 20 years of luxury real estate experience, Sarah founded PrestigeEstates to redefine the property buying experience.",
  },
  {
    name: "Michael Chen",
    role: "Senior Property Advisor",
    image: team2,
    bio: "Michael specializes in high-end residential properties and has closed over $500M in transactions throughout his career.",
  },
  {
    name: "Emily Rodriguez",
    role: "Client Relations Director",
    image: team3,
    bio: "Emily ensures every client receives personalized attention and support throughout their real estate journey.",
  },
];

const values = [
  {
    icon: Target,
    title: "Client-Focused",
    description: "Your goals are our priority. We listen, understand, and deliver results that exceed expectations.",
  },
  {
    icon: Eye,
    title: "Transparency",
    description: "We believe in honest, open communication throughout every step of the process.",
  },
  {
    icon: Award,
    title: "Excellence",
    description: "We hold ourselves to the highest standards in service, integrity, and professionalism.",
  },
  {
    icon: Users,
    title: "Relationships",
    description: "We build lasting relationships based on trust, respect, and mutual success.",
  },
];

export default function About() {
  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Hero */}
      <section className="pt-32 pb-20 bg-secondary">
        <div className="container mx-auto px-6">
          <SectionHeading
            tagline="About Us"
            title="Your Trusted Partner in Luxury Real Estate"
            description="For over 15 years, PrestigeEstates has been helping clients find their dream homes and make smart real estate investments."
          />
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20 lg:py-32">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <div>
              <span className="inline-block text-gold text-sm font-semibold uppercase tracking-widest mb-4">
                Our Story
              </span>
              <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground leading-tight mb-6">
                Building Dreams, One Home at a Time
              </h2>
              <div className="space-y-4 text-muted-foreground leading-relaxed">
                <p>
                  Founded in 2009, PrestigeEstates was born from a simple belief: 
                  finding your dream home should be an extraordinary experience, not 
                  a stressful one.
                </p>
                <p>
                  Our founder, Sarah Mitchell, saw an opportunity to bring a more 
                  personalized, client-centric approach to luxury real estate. 
                  Starting with a small team of passionate agents, we've grown into 
                  one of the most respected agencies in the industry.
                </p>
                <p>
                  Today, we serve clients across the nation, helping them buy, sell, 
                  and invest in exceptional properties. Our success is measured not 
                  just in transactions, but in the lasting relationships we build 
                  with every client.
                </p>
              </div>
              <div className="mt-8 grid grid-cols-3 gap-8">
                <div>
                  <div className="font-display text-3xl font-bold text-gold">$2.5B+</div>
                  <div className="text-sm text-muted-foreground mt-1">Sales Volume</div>
                </div>
                <div>
                  <div className="font-display text-3xl font-bold text-gold">500+</div>
                  <div className="text-sm text-muted-foreground mt-1">Happy Clients</div>
                </div>
                <div>
                  <div className="font-display text-3xl font-bold text-gold">15+</div>
                  <div className="text-sm text-muted-foreground mt-1">Years Experience</div>
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="aspect-[4/5] rounded-sm overflow-hidden">
                <img
                  src={team1}
                  alt="Our founder"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-6 -left-6 w-48 h-48 bg-gradient-gold rounded-sm hidden lg:block" />
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Values */}
      <section className="py-20 lg:py-32 bg-secondary">
        <div className="container mx-auto px-6">
          <SectionHeading
            tagline="Mission & Values"
            title="What Drives Us Every Day"
            description="Our core values guide every interaction and decision we make."
          />

          <div className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 rounded-full bg-gradient-gold flex items-center justify-center mx-auto mb-6">
                  <value.icon size={28} className="text-accent-foreground" />
                </div>
                <h3 className="font-display text-xl font-semibold text-foreground mb-3">
                  {value.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 lg:py-32">
        <div className="container mx-auto px-6">
          <SectionHeading
            tagline="Our Team"
            title="Meet the Experts Behind Your Success"
            description="Our team of experienced professionals is dedicated to helping you achieve your real estate goals."
          />

          <div className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {teamMembers.map((member, index) => (
              <div
                key={index}
                className="group bg-card rounded-sm overflow-hidden shadow-elegant transition-elegant hover:shadow-lg"
              >
                <div className="aspect-[3/4] overflow-hidden">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full object-cover transition-elegant group-hover:scale-105"
                  />
                </div>
                <div className="p-6">
                  <h3 className="font-display text-xl font-semibold text-foreground">
                    {member.name}
                  </h3>
                  <p className="text-gold text-sm font-medium mb-3">{member.role}</p>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {member.bio}
                  </p>
                </div>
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
              Ready to Work with Our Team?
            </h2>
            <p className="mt-6 text-lg text-primary-foreground/70">
              Let us help you find the perfect property or get the best value for your home.
            </p>
            <div className="mt-10">
              <Button variant="gold" size="xl" asChild>
                <Link to="/contact">Get in Touch</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
