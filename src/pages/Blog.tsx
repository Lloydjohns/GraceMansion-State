import { Link } from "react-router-dom";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { SectionHeading } from "@/components/SectionHeading";
import { Calendar, User, ArrowRight } from "lucide-react";

import property1 from "@/assets/property-1.jpg";
import property2 from "@/assets/property-2.jpg";
import property3 from "@/assets/property-3.jpg";
import property4 from "@/assets/property-4.jpg";

const blogPosts = [
  {
    id: "1",
    image: property1,
    category: "Home Buying",
    title: "10 Essential Tips for First-Time Home Buyers",
    excerpt: "Navigate the home buying process with confidence using these expert-approved strategies for first-time buyers.",
    author: "Sarah Mitchell",
    date: "December 15, 2024",
    featured: true,
  },
  {
    id: "2",
    image: property2,
    category: "Market Trends",
    title: "2024 Luxury Real Estate Market Outlook",
    excerpt: "Explore the key trends shaping the luxury real estate market and what they mean for buyers and sellers.",
    author: "Michael Chen",
    date: "December 10, 2024",
  },
  {
    id: "3",
    image: property3,
    category: "Investment",
    title: "Building Wealth Through Real Estate Investment",
    excerpt: "Learn proven strategies for building a profitable real estate investment portfolio.",
    author: "Emily Rodriguez",
    date: "December 5, 2024",
  },
  {
    id: "4",
    image: property4,
    category: "Home Selling",
    title: "How to Stage Your Home for Maximum Value",
    excerpt: "Professional staging tips that can help you sell your home faster and for a higher price.",
    author: "Sarah Mitchell",
    date: "November 28, 2024",
  },
  {
    id: "5",
    image: property1,
    category: "Lifestyle",
    title: "The Rise of Smart Homes in Luxury Real Estate",
    excerpt: "Discover how technology is transforming luxury living and what buyers are looking for.",
    author: "Michael Chen",
    date: "November 20, 2024",
  },
  {
    id: "6",
    image: property3,
    category: "Home Buying",
    title: "Understanding Mortgage Options in 2024",
    excerpt: "A comprehensive guide to the different mortgage options available to home buyers today.",
    author: "Emily Rodriguez",
    date: "November 15, 2024",
  },
];

const categories = [
  "All",
  "Home Buying",
  "Home Selling",
  "Market Trends",
  "Investment",
  "Lifestyle",
];

export default function Blog() {
  const featuredPost = blogPosts.find((post) => post.featured);
  const regularPosts = blogPosts.filter((post) => !post.featured);

  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Hero */}
      <section className="pt-32 pb-16 bg-secondary">
        <div className="container mx-auto px-6">
          <SectionHeading
            tagline="Blog & Resources"
            title="Insights & Market Intelligence"
            description="Expert advice, market trends, and tips to help you make informed real estate decisions."
          />
        </div>
      </section>

      {/* Categories */}
      <section className="py-8 bg-card border-b border-border">
        <div className="container mx-auto px-6">
          <div className="flex flex-wrap gap-3">
            {categories.map((category, index) => (
              <button
                key={index}
                className={`px-4 py-2 text-sm font-medium rounded-sm transition-elegant ${
                  index === 0
                    ? "bg-primary text-primary-foreground"
                    : "bg-secondary text-foreground hover:bg-primary hover:text-primary-foreground"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Post */}
      {featuredPost && (
        <section className="py-16">
          <div className="container mx-auto px-6">
            <Link
              to={`/blog/${featuredPost.id}`}
              className="group grid lg:grid-cols-2 gap-8 bg-card rounded-sm overflow-hidden shadow-elegant transition-elegant hover:shadow-lg"
            >
              <div className="aspect-[16/10] lg:aspect-auto overflow-hidden">
                <img
                  src={featuredPost.image}
                  alt={featuredPost.title}
                  className="w-full h-full object-cover transition-elegant group-hover:scale-105"
                />
              </div>
              <div className="p-8 lg:p-12 flex flex-col justify-center">
                <span className="inline-block px-3 py-1 bg-gold/10 text-gold text-xs font-semibold uppercase tracking-wide rounded-sm w-fit mb-4">
                  Featured • {featuredPost.category}
                </span>
                <h2 className="font-display text-2xl md:text-3xl lg:text-4xl font-bold text-foreground leading-tight mb-4 group-hover:text-gold transition-elegant">
                  {featuredPost.title}
                </h2>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  {featuredPost.excerpt}
                </p>
                <div className="flex items-center gap-4 text-sm text-muted-foreground">
                  <div className="flex items-center gap-2">
                    <User size={16} />
                    <span>{featuredPost.author}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Calendar size={16} />
                    <span>{featuredPost.date}</span>
                  </div>
                </div>
                <div className="mt-6 flex items-center gap-2 text-gold font-medium group-hover:gap-4 transition-all">
                  Read Article <ArrowRight size={18} />
                </div>
              </div>
            </Link>
          </div>
        </section>
      )}

      {/* Blog Grid */}
      <section className="py-16">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {regularPosts.map((post) => (
              <Link
                key={post.id}
                to={`/blog/${post.id}`}
                className="group bg-card rounded-sm overflow-hidden shadow-elegant transition-elegant hover:shadow-lg"
              >
                <div className="aspect-[16/10] overflow-hidden">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-full object-cover transition-elegant group-hover:scale-105"
                  />
                </div>
                <div className="p-6">
                  <span className="inline-block px-3 py-1 bg-gold/10 text-gold text-xs font-semibold uppercase tracking-wide rounded-sm mb-4">
                    {post.category}
                  </span>
                  <h3 className="font-display text-xl font-semibold text-foreground leading-tight mb-3 group-hover:text-gold transition-elegant">
                    {post.title}
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed mb-4 line-clamp-2">
                    {post.excerpt}
                  </p>
                  <div className="flex items-center gap-4 text-xs text-muted-foreground">
                    <div className="flex items-center gap-1">
                      <User size={14} />
                      <span>{post.author}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Calendar size={14} />
                      <span>{post.date}</span>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
