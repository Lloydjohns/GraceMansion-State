import { useState } from "react";
import { Link } from "react-router-dom";
import { Search, SlidersHorizontal, X } from "lucide-react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { SectionHeading } from "@/components/SectionHeading";
import { PropertyCard } from "@/components/PropertyCard";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

import property1 from "@/assets/property-1.jpg";
import property2 from "@/assets/property-2.jpg";
import property3 from "@/assets/property-3.jpg";
import property4 from "@/assets/property-4.jpg";

const allProperties = [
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
    type: "House",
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
    title: "Downtown Loft Apartment",
    location: "Chicago, Illinois",
    price: "$1,250,000",
    bedrooms: 2,
    bathrooms: 2,
    sqft: 1800,
    type: "Condo",
  },
  {
    id: "6",
    image: property3,
    title: "Waterfront Estate",
    location: "San Diego, California",
    price: "$5,900,000",
    bedrooms: 5,
    bathrooms: 4,
    sqft: 5200,
    type: "House",
  },
];

export default function Properties() {
  const [showFilters, setShowFilters] = useState(false);
  const [propertyType, setPropertyType] = useState<string>("");
  const [priceRange, setPriceRange] = useState<string>("");
  const [bedrooms, setBedrooms] = useState<string>("");

  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Hero */}
      <section className="pt-32 pb-16 bg-secondary">
        <div className="container mx-auto px-6">
          <SectionHeading
            tagline="Our Properties"
            title="Find Your Perfect Property"
            description="Browse our exclusive collection of luxury properties available for sale and rent."
          />
        </div>
      </section>

      {/* Search & Filters */}
      <section className="py-8 bg-card border-b border-border sticky top-20 z-40">
        <div className="container mx-auto px-6">
          <div className="flex flex-col lg:flex-row gap-4">
            {/* Search Input */}
            <div className="relative flex-1">
              <Search
                size={20}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground"
              />
              <Input
                placeholder="Search by location, property name..."
                className="pl-12 h-12"
              />
            </div>

            {/* Desktop Filters */}
            <div className="hidden lg:flex items-center gap-4">
              <Select value={propertyType} onValueChange={setPropertyType}>
                <SelectTrigger className="w-[160px] h-12">
                  <SelectValue placeholder="Property Type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="house">House</SelectItem>
                  <SelectItem value="condo">Condo</SelectItem>
                  <SelectItem value="penthouse">Penthouse</SelectItem>
                  <SelectItem value="villa">Villa</SelectItem>
                  <SelectItem value="townhouse">Townhouse</SelectItem>
                </SelectContent>
              </Select>

              <Select value={priceRange} onValueChange={setPriceRange}>
                <SelectTrigger className="w-[160px] h-12">
                  <SelectValue placeholder="Price Range" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="0-1m">Under $1M</SelectItem>
                  <SelectItem value="1-3m">$1M - $3M</SelectItem>
                  <SelectItem value="3-5m">$3M - $5M</SelectItem>
                  <SelectItem value="5-10m">$5M - $10M</SelectItem>
                  <SelectItem value="10m+">$10M+</SelectItem>
                </SelectContent>
              </Select>

              <Select value={bedrooms} onValueChange={setBedrooms}>
                <SelectTrigger className="w-[140px] h-12">
                  <SelectValue placeholder="Bedrooms" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="1">1+ Beds</SelectItem>
                  <SelectItem value="2">2+ Beds</SelectItem>
                  <SelectItem value="3">3+ Beds</SelectItem>
                  <SelectItem value="4">4+ Beds</SelectItem>
                  <SelectItem value="5">5+ Beds</SelectItem>
                </SelectContent>
              </Select>

              <Button variant="gold" className="h-12">
                Search
              </Button>
            </div>

            {/* Mobile Filter Toggle */}
            <Button
              variant="outline"
              className="lg:hidden h-12"
              onClick={() => setShowFilters(!showFilters)}
            >
              <SlidersHorizontal size={18} className="mr-2" />
              Filters
            </Button>
          </div>

          {/* Mobile Filters Panel */}
          {showFilters && (
            <div className="lg:hidden mt-4 p-4 bg-secondary rounded-sm animate-fade-in">
              <div className="flex items-center justify-between mb-4">
                <span className="font-semibold">Filters</span>
                <button onClick={() => setShowFilters(false)}>
                  <X size={20} />
                </button>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <Select value={propertyType} onValueChange={setPropertyType}>
                  <SelectTrigger>
                    <SelectValue placeholder="Property Type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="house">House</SelectItem>
                    <SelectItem value="condo">Condo</SelectItem>
                    <SelectItem value="penthouse">Penthouse</SelectItem>
                    <SelectItem value="villa">Villa</SelectItem>
                    <SelectItem value="townhouse">Townhouse</SelectItem>
                  </SelectContent>
                </Select>

                <Select value={priceRange} onValueChange={setPriceRange}>
                  <SelectTrigger>
                    <SelectValue placeholder="Price Range" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="0-1m">Under $1M</SelectItem>
                    <SelectItem value="1-3m">$1M - $3M</SelectItem>
                    <SelectItem value="3-5m">$3M - $5M</SelectItem>
                    <SelectItem value="5-10m">$5M - $10M</SelectItem>
                    <SelectItem value="10m+">$10M+</SelectItem>
                  </SelectContent>
                </Select>

                <Select value={bedrooms} onValueChange={setBedrooms}>
                  <SelectTrigger>
                    <SelectValue placeholder="Bedrooms" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="1">1+ Beds</SelectItem>
                    <SelectItem value="2">2+ Beds</SelectItem>
                    <SelectItem value="3">3+ Beds</SelectItem>
                    <SelectItem value="4">4+ Beds</SelectItem>
                    <SelectItem value="5">5+ Beds</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <Button variant="gold" className="w-full mt-4">
                Apply Filters
              </Button>
            </div>
          )}
        </div>
      </section>

      {/* Properties Grid */}
      <section className="py-16">
        <div className="container mx-auto px-6">
          <div className="flex items-center justify-between mb-8">
            <p className="text-muted-foreground">
              Showing <span className="text-foreground font-semibold">{allProperties.length}</span> properties
            </p>
            <Select defaultValue="newest">
              <SelectTrigger className="w-[160px]">
                <SelectValue placeholder="Sort by" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="newest">Newest First</SelectItem>
                <SelectItem value="price-low">Price: Low to High</SelectItem>
                <SelectItem value="price-high">Price: High to Low</SelectItem>
                <SelectItem value="sqft">Square Feet</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {allProperties.map((property) => (
              <PropertyCard key={property.id} {...property} />
            ))}
          </div>

          {/* Load More */}
          <div className="mt-12 text-center">
            <Button variant="outline" size="lg">
              Load More Properties
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
