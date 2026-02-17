import { useParams, Link } from "react-router-dom";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Bed, Bath, Square, MapPin, Calendar, Car, Trees, Shield, ChevronLeft, Heart, Share2, Phone, Mail } from "lucide-react";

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
    featured: true,
    yearBuilt: 2021,
    garage: 2,
    lotSize: "N/A",
    description: "Experience the pinnacle of urban luxury living in this stunning penthouse perched atop one of Manhattan's most prestigious addresses. Floor-to-ceiling windows offer breathtaking panoramic views of the iconic city skyline, while the open-concept living space features custom Italian marble flooring and designer finishes throughout. The gourmet chef's kitchen boasts top-of-the-line Miele appliances, a massive center island, and a temperature-controlled wine room. The primary suite is a true retreat with a spa-inspired bathroom, walk-in closet with custom millwork, and a private terrace perfect for morning coffee or evening cocktails.",
    features: ["Private Elevator", "Smart Home System", "Wine Cellar", "Concierge Service", "Rooftop Terrace", "Floor-to-Ceiling Windows"],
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
    yearBuilt: 2019,
    garage: 4,
    lotSize: "2.5 acres",
    description: "Nestled in the prestigious hills of Malibu, this Mediterranean-inspired villa offers the ultimate California lifestyle. The estate features stunning ocean views from nearly every room, with seamless indoor-outdoor living spaces perfect for entertaining. The resort-style backyard includes an infinity pool, outdoor kitchen, and lush landscaping. Inside, you'll find hand-painted Italian tiles, exposed beam ceilings, and a grand living room with a stone fireplace. The property includes a detached guest house, wine cave, and direct access to hiking trails.",
    features: ["Ocean Views", "Infinity Pool", "Guest House", "Wine Cave", "Outdoor Kitchen", "Private Beach Access"],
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
    yearBuilt: 2022,
    garage: 3,
    lotSize: "0.75 acres",
    description: "This architectural masterpiece sits directly on the pristine shores of Miami Beach, offering an unparalleled beachfront lifestyle. The contemporary design features walls of glass that frame the turquoise waters and white sand beach. The open floor plan is perfect for both intimate gatherings and grand entertaining. A private dock accommodates yachts up to 60 feet, while the rooftop deck provides 360-degree views of the ocean and downtown Miami skyline. The home includes a state-of-the-art home theater, gym, and spa.",
    features: ["Direct Beach Access", "Private Dock", "Rooftop Deck", "Home Theater", "Gym & Spa", "Hurricane Impact Windows"],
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
    yearBuilt: 1890,
    garage: 1,
    lotSize: "0.1 acres",
    description: "This meticulously restored 19th-century brownstone combines historic charm with modern luxury in the heart of Brooklyn. Original details including ornate crown moldings, decorative fireplaces, and stunning hardwood floors have been lovingly preserved. The kitchen and bathrooms have been completely renovated with contemporary fixtures while maintaining period-appropriate aesthetics. A private garden oasis provides a peaceful retreat in the bustling city, and the finished basement includes a recreation room and wine storage.",
    features: ["Original Details", "Private Garden", "Finished Basement", "Wine Storage", "Marble Fireplaces", "Chef's Kitchen"],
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
    yearBuilt: 2018,
    garage: 6,
    lotSize: "15 acres",
    description: "Set amidst rolling vineyards in the heart of Napa Valley, this Tuscan-inspired estate offers a rare combination of grandeur and intimacy. The property features its own working vineyard producing award-winning wines, along with a professional-grade wine production facility. The main residence showcases hand-carved stone fireplaces, imported antique chandeliers, and custom millwork throughout. Multiple outdoor terraces provide stunning views of the surrounding wine country, while the infinity pool and spa offer the perfect spot to unwind.",
    features: ["Private Vineyard", "Wine Production Facility", "Infinity Pool", "Outdoor Pavilion", "Guest Cottage", "Helipad"],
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
    yearBuilt: 2020,
    garage: 3,
    lotSize: "8 acres",
    description: "Perched dramatically on the cliffs of Big Sur, this architectural wonder offers one of the most spectacular settings in the world. The home appears to float above the Pacific Ocean, with walls of glass capturing the ever-changing seascape. Sustainable design elements include solar panels, rainwater collection, and geothermal heating. The interior features locally sourced redwood, natural stone, and custom furnishings. A private trail leads down to a secluded beach cove accessible only from the property.",
    features: ["Cliffside Location", "Private Beach Cove", "Sustainable Design", "Heated Floors", "Meditation Pavilion", "Art Studio"],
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
    yearBuilt: 2021,
    garage: 4,
    lotSize: "3 acres",
    description: "This contemporary desert masterpiece blends seamlessly with its dramatic Sonoran Desert surroundings. Floor-to-ceiling windows frame views of Camelback Mountain, while the clean architectural lines create a serene, gallery-like atmosphere. The home features a negative-edge pool that appears to spill into the desert landscape, an outdoor living room with a fire feature, and a chef's kitchen with custom cabinetry. The primary suite includes a private courtyard with an outdoor shower and soaking tub.",
    features: ["Mountain Views", "Negative Edge Pool", "Desert Landscaping", "Outdoor Fireplace", "Home Automation", "Private Courtyard"],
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
    yearBuilt: 2019,
    garage: 5,
    lotSize: "2 acres",
    description: "This stunning mountain retreat offers direct lake access on the pristine shores of Lake Tahoe. The lodge-inspired design features soaring timber-frame construction, massive stone fireplaces, and walls of windows capturing lake and mountain views. A private pier and boat house make water activities easily accessible, while the ski-in/ski-out location provides direct access to world-class slopes. The gourmet kitchen, home theater, and game room make this an ideal property for entertaining family and friends year-round.",
    features: ["Private Pier", "Boat House", "Ski-in/Ski-out", "Hot Tub", "Game Room", "Wine Cellar"],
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
    yearBuilt: 2023,
    garage: 8,
    lotSize: "1.5 acres",
    description: "This brand-new contemporary masterpiece sets a new standard for luxury living in Beverly Hills. The home features a dramatic floating staircase, custom LED lighting throughout, and smart home technology controlling every aspect of the residence. Multiple outdoor entertaining areas include an infinity pool, outdoor theater, and professional-grade sports court. The primary suite spans an entire wing with a private terrace, dual bathrooms, and boutique-style closets. A separate wellness pavilion includes a gym, spa, and meditation garden.",
    features: ["Infinity Pool", "Outdoor Theater", "Sports Court", "Wellness Pavilion", "Smart Home", "City Views"],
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
    yearBuilt: 2017,
    garage: 3,
    lotSize: "1 acre",
    description: "This elegant Mediterranean estate captures the essence of the California Riviera lifestyle. Situated on a bluff overlooking the Pacific, the property offers spectacular ocean views and gentle sea breezes. The home features hand-troweled plaster walls, terracotta tile roofing, and wrought-iron details. A central courtyard with a fountain provides a tranquil gathering space, while the resort-style pool and spa area is perfect for al fresco entertaining. The property includes mature olive trees, citrus groves, and beautiful gardens.",
    features: ["Ocean Views", "Courtyard Fountain", "Resort Pool", "Olive Groves", "Outdoor Dining", "Wine Room"],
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
    yearBuilt: 2020,
    garage: 2,
    lotSize: "0.5 acres",
    description: "Escape to this tropical paradise in the heart of Key West, where Caribbean-inspired architecture meets modern luxury. The home features a spectacular open floor plan with disappearing glass walls that blend indoor and outdoor living. Lush tropical landscaping surrounds the heated pool and spa, while multiple covered terraces provide perfect spots for relaxation. The chef's kitchen opens to a spacious great room with vaulted ceilings and exposed beams. A private dock accommodates boats up to 40 feet.",
    features: ["Tropical Gardens", "Heated Pool & Spa", "Private Dock", "Hurricane Safe Room", "Outdoor Bar", "Guest Suite"],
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
    yearBuilt: 2022,
    garage: 6,
    lotSize: "35 acres",
    description: "This magnificent mountain estate offers the ultimate Aspen lifestyle on 35 private acres with stunning views of the Elk Mountains. The lodge-inspired main residence features reclaimed timber beams, hand-cut stone, and custom ironwork throughout. A separate guest house, caretaker's quarters, and equestrian facilities provide flexibility for family and staff. Direct ski access, miles of private trails, and a spring-fed pond make this a year-round recreational paradise. The great room soars to 30 feet with floor-to-ceiling windows framing the mountain views.",
    features: ["35 Private Acres", "Ski Access", "Equestrian Facilities", "Guest House", "Private Trails", "Pond"],
  },
];

export default function PropertyDetail() {
  const { id } = useParams();
  const property = allProperties.find((p) => p.id === id);

  if (!property) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <div className="pt-32 pb-20 container mx-auto px-6 text-center">
          <h1 className="font-display text-4xl font-bold text-foreground">Property Not Found</h1>
          <p className="mt-4 text-muted-foreground">The property you're looking for doesn't exist.</p>
          <Button variant="gold" className="mt-8" asChild>
            <Link to="/properties">Back to Properties</Link>
          </Button>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Hero Image */}
      <section className="relative h-[60vh] min-h-[500px]">
        <img
          src={property.image}
          alt={property.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent" />
        
        {/* Back Button */}
        <Link
          to="/properties"
          className="absolute top-28 left-6 flex items-center gap-2 text-primary-foreground bg-primary/50 backdrop-blur-sm px-4 py-2 rounded-sm hover:bg-primary/70 transition-elegant"
        >
          <ChevronLeft size={20} />
          Back to Properties
        </Link>

        {/* Actions */}
        <div className="absolute top-28 right-6 flex gap-3">
          <button className="w-12 h-12 rounded-full bg-card/80 backdrop-blur-sm flex items-center justify-center transition-elegant hover:bg-gold hover:text-accent-foreground">
            <Heart size={20} />
          </button>
          <button className="w-12 h-12 rounded-full bg-card/80 backdrop-blur-sm flex items-center justify-center transition-elegant hover:bg-gold hover:text-accent-foreground">
            <Share2 size={20} />
          </button>
        </div>
      </section>

      {/* Property Info */}
      <section className="py-12 lg:py-20">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Main Content */}
            <div className="lg:col-span-2">
              {/* Header */}
              <div className="mb-8">
                <div className="flex items-center gap-3 mb-4">
                  <span className="px-3 py-1 bg-gold text-accent-foreground text-xs font-semibold uppercase tracking-wide rounded-sm">
                    {property.type}
                  </span>
                  {property.featured && (
                    <span className="px-3 py-1 bg-primary text-primary-foreground text-xs font-semibold uppercase tracking-wide rounded-sm">
                      Featured
                    </span>
                  )}
                </div>
                <h1 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
                  {property.title}
                </h1>
                <div className="flex items-center gap-2 text-muted-foreground">
                  <MapPin size={18} className="text-gold" />
                  <span className="text-lg">{property.location}</span>
                </div>
              </div>

              {/* Quick Stats */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6 p-6 bg-secondary rounded-sm mb-8">
                <div className="text-center">
                  <Bed size={24} className="mx-auto text-gold mb-2" />
                  <div className="font-display text-2xl font-bold text-foreground">{property.bedrooms}</div>
                  <div className="text-sm text-muted-foreground">Bedrooms</div>
                </div>
                <div className="text-center">
                  <Bath size={24} className="mx-auto text-gold mb-2" />
                  <div className="font-display text-2xl font-bold text-foreground">{property.bathrooms}</div>
                  <div className="text-sm text-muted-foreground">Bathrooms</div>
                </div>
                <div className="text-center">
                  <Square size={24} className="mx-auto text-gold mb-2" />
                  <div className="font-display text-2xl font-bold text-foreground">{property.sqft.toLocaleString()}</div>
                  <div className="text-sm text-muted-foreground">Sq Ft</div>
                </div>
                <div className="text-center">
                  <Car size={24} className="mx-auto text-gold mb-2" />
                  <div className="font-display text-2xl font-bold text-foreground">{property.garage}</div>
                  <div className="text-sm text-muted-foreground">Garage</div>
                </div>
              </div>

              {/* Description */}
              <div className="mb-8">
                <h2 className="font-display text-2xl font-semibold text-foreground mb-4">Description</h2>
                <p className="text-muted-foreground leading-relaxed text-lg">
                  {property.description}
                </p>
              </div>

              {/* Property Details */}
              <div className="mb-8">
                <h2 className="font-display text-2xl font-semibold text-foreground mb-4">Property Details</h2>
                <div className="grid grid-cols-2 gap-4">
                  <div className="flex items-center gap-3 p-4 bg-secondary rounded-sm">
                    <Calendar size={20} className="text-gold" />
                    <div>
                      <div className="text-sm text-muted-foreground">Year Built</div>
                      <div className="font-medium text-foreground">{property.yearBuilt}</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 p-4 bg-secondary rounded-sm">
                    <Trees size={20} className="text-gold" />
                    <div>
                      <div className="text-sm text-muted-foreground">Lot Size</div>
                      <div className="font-medium text-foreground">{property.lotSize}</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Features */}
              <div>
                <h2 className="font-display text-2xl font-semibold text-foreground mb-4">Features & Amenities</h2>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                  {property.features.map((feature, index) => (
                    <div
                      key={index}
                      className="flex items-center gap-2 p-3 bg-secondary rounded-sm"
                    >
                      <Shield size={16} className="text-gold" />
                      <span className="text-foreground">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-1">
              <div className="sticky top-28 bg-card rounded-sm shadow-elegant p-8">
                <div className="text-center mb-6">
                  <div className="text-sm text-muted-foreground uppercase tracking-wide mb-2">Price</div>
                  <div className="font-display text-4xl font-bold text-gold">{property.price}</div>
                </div>

                <div className="space-y-4">
                  <Button variant="gold" size="lg" className="w-full" asChild>
                    <Link to="/contact">Schedule a Viewing</Link>
                  </Button>
                  <Button variant="outline" size="lg" className="w-full">
                    <Phone size={18} className="mr-2" />
                    Call Agent
                  </Button>
                  <Button variant="outline" size="lg" className="w-full">
                    <Mail size={18} className="mr-2" />
                    Send Message
                  </Button>
                </div>

                <div className="mt-8 pt-6 border-t border-border">
                  <div className="text-center">
                    <div className="w-16 h-16 bg-gradient-gold rounded-full mx-auto mb-3 flex items-center justify-center">
                      <span className="font-display text-xl font-bold text-accent-foreground">PE</span>
                    </div>
                    <div className="font-display text-lg font-semibold text-foreground">Prestige Estates</div>
                    <div className="text-sm text-muted-foreground">Luxury Real Estate Specialists</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
