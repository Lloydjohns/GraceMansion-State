import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { SectionHeading } from "@/components/SectionHeading";
import { PropertyCard } from "@/components/PropertyCard";
import { Award, Users, Home, Shield, ChevronRight } from "lucide-react";

import heroImage from "@/assets/hero-home.jpg";
import property1 from "@/assets/property-1.jpg";
import property2 from "@/assets/property-2.jpg";
import property3 from "@/assets/property-3.jpg";
import property4 from "@/assets/property-4.jpg";

const featuredProperties = [
  {
    id: "1",
    image: property1,
    title: "Luxury Penthouse with City Views",
    location: "Manhattan, New York",
    price: "$4,500,000",
    bedrooms: 4,
    bathrooms: 3,
    sqft: 3200,
    type: "Penthouse",
    featured: true,
  },
  {
    id: "2",
    image: property2,
    title: "Mediterranean Villa Estate",
    location: "Malibu, California",
    price: "$8,750,000",
    bedrooms: 6,
    bathrooms: 5,
    sqft: 6500,
    type: "Villa",
  },
  {
    id: "3",
    image: property3,
    title: "Modern Beachfront Residence",
    location: "Miami Beach, Florida",
    price: "$6,200,000",
    bedrooms: 5,
    bathrooms: 4,
    sqft: 4800,
    type: "Villa",
  },
  {
    id: "4",
    image: property4,
    title: "Historic Brownstone Townhouse",
    location: "Brooklyn, New York",
    price: "$3,950,000",
    bedrooms: 4,
    bathrooms: 3,
    sqft: 3800,
    type: "Townhouse",
  },
  {
    id: "5",
    image: property1,
    title: "Tuscan-Style Villa Retreat",
    location: "Napa Valley, California",
    price: "$12,500,000",
    bedrooms: 7,
    bathrooms: 8,
    sqft: 9200,
    type: "Villa",
  },
  {
    id: "6",
    image: property2,
    title: "Oceanview Cliffside Villa",
    location: "Big Sur, California",
    price: "$15,900,000",
    bedrooms: 5,
    bathrooms: 6,
    sqft: 5800,
    type: "Villa",
  },
  {
    id: "7",
    image: property3,
    title: "Modern Desert Villa",
    location: "Scottsdale, Arizona",
    price: "$5,750,000",
    bedrooms: 5,
    bathrooms: 5,
    sqft: 6200,
    type: "Villa",
  },
  {
    id: "8",
    image: property4,
    title: "Lakefront Mountain Villa",
    location: "Lake Tahoe, Nevada",
    price: "$9,800,000",
    bedrooms: 6,
    bathrooms: 7,
    sqft: 7500,
    type: "Villa",
  },
  {
    id: "9",
    image: property1,
    title: "Contemporary Hillside Villa",
    location: "Beverly Hills, California",
    price: "$22,000,000",
    bedrooms: 8,
    bathrooms: 10,
    sqft: 12000,
    type: "Villa",
  },
  {
    id: "10",
    image: property2,
    title: "Seaside Mediterranean Villa",
    location: "Santa Barbara, California",
    price: "$7,450,000",
    bedrooms: 5,
    bathrooms: 5,
    sqft: 5400,
    type: "Villa",
  },
  {
    id: "11",
    image: property3,
    title: "Tropical Paradise Villa",
    location: "Key West, Florida",
    price: "$4,200,000",
    bedrooms: 4,
    bathrooms: 4,
    sqft: 3600,
    type: "Villa",
  },
  {
    id: "12",
    image: property4,
    title: "Mountain View Ranch Villa",
    location: "Aspen, Colorado",
    price: "$18,500,000",
    bedrooms: 7,
    bathrooms: 9,
    sqft: 11000,
    type: "Villa",
  },
];

const whyChooseUs = [
  {
    icon: Award,
    title: "Award-Winning Service",
    description: "Recognized as the top luxury real estate agency for 5 consecutive years.",
  },
  {
    icon: Users,
    title: "Expert Team",
    description: "Our agents have an average of 15+ years in luxury real estate.",
  },
  {
    icon: Home,
    title: "Exclusive Listings",
    description: "Access to off-market properties not available anywhere else.",
  },
  {
    icon: Shield,
    title: "Trusted & Secure",
    description: "100% confidential transactions with verified buyers and sellers.",
  },
];

const stats = [
  { value: "$2.5B+", label: "Properties Sold" },
  { value: "500+", label: "Happy Clients" },
  { value: "15+", label: "Years Experience" },
  { value: "98%", label: "Client Satisfaction" },
];

export default function Index() {
  return (
    <div className="min-h-screen bg-background">
      <Header variant="transparent" />

      {/* Hero Section */}
      <section className="relative h-screen min-h-[700px] flex items-center justify-center">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${heroImage})` }}
        >
          <div className="absolute inset-0 bg-gradient-hero" />
        </div>

        <div className="relative z-10 container mx-auto px-6 text-center">
          <div className="max-w-4xl mx-auto">
            <h1 className="font-display text-4xl md:text-5xl lg:text-7xl font-bold text-primary-foreground leading-tight animate-fade-up opacity-0">
              Find Your Dream Home in{" "}
              <span className="text-gold">Extraordinary</span> Places
            </h1>
            <p className="mt-6 text-lg md:text-xl text-primary-foreground/80 max-w-2xl mx-auto animate-fade-up opacity-0 delay-200">
              Discover luxury properties tailored to your lifestyle. Experience 
              exceptional service and find the perfect place to call home.
            </p>
            <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-up opacity-0 delay-300">
              <Button variant="gold" size="xl" asChild>
                <Link to="/properties">Start Your Search</Link>
              </Button>
              <Button variant="hero-outline" size="xl" asChild>
                <Link to="/contact">Contact an Agent</Link>
              </Button>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-primary-foreground/50 rounded-full flex items-start justify-center p-2">
            <div className="w-1 h-2 bg-primary-foreground/50 rounded-full" />
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-primary py-16">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="font-display text-3xl md:text-4xl font-bold text-gold mb-2">
                  {stat.value}
                </div>
                <div className="text-primary-foreground/70 text-sm uppercase tracking-widest">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Properties Section */}
      <section className="py-20 lg:py-32">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12">
            <SectionHeading
              tagline="Featured Properties"
              title="Exceptional Homes for Exceptional Living"
              align="left"
              className="md:max-w-xl"
            />
            <Button variant="outline" asChild>
              <Link to="/properties">
                View All Properties <ChevronRight size={18} />
              </Link>
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {featuredProperties.map((property) => (
              <PropertyCard key={property.id} {...property} />
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-20 lg:py-32 bg-secondary">
        <div className="container mx-auto px-6">
          <SectionHeading
            tagline="Why Choose Us"
            title="The Prestige Estates Difference"
            description="We combine market expertise, personalized service, and exclusive access to help you achieve your real estate goals."
          />

          <div className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {whyChooseUs.map((item, index) => (
              <div
                key={index}
                className="bg-card p-8 rounded-sm shadow-elegant transition-elegant hover:shadow-lg hover:-translate-y-1"
              >
                <div className="w-14 h-14 rounded-full bg-gradient-gold flex items-center justify-center mb-6">
                  <item.icon size={24} className="text-accent-foreground" />
                </div>
                <h3 className="font-display text-xl font-semibold text-foreground mb-3">
                  {item.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 lg:py-32 bg-primary">
        <div className="container mx-auto px-6 text-center">
          <div className="max-w-3xl mx-auto">
            <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-primary-foreground leading-tight">
              Ready to Find Your <span className="text-gold">Perfect Home</span>?
            </h2>
            <p className="mt-6 text-lg text-primary-foreground/70">
              Schedule a consultation with one of our expert agents and start your 
              journey to finding the property of your dreams.
            </p>
            <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button variant="gold" size="xl" asChild>
                <Link to="/contact">Schedule Consultation</Link>
              </Button>
              <Button variant="hero-outline" size="xl" asChild>
                <Link to="/properties">Browse Properties</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
