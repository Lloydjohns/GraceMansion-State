import { useState } from "react";
import { Link } from "react-router-dom";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { SectionHeading } from "@/components/SectionHeading";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { MapPin, Phone, Mail, Clock, Calendar, Video, ChevronRight, ChevronLeft } from "lucide-react";

const contactInfo = [
  {
    icon: MapPin,
    title: "Office Address",
    content: "123 Luxury Avenue, Suite 500\nBeverly Hills, CA 90210",
  },
  {
    icon: Phone,
    title: "Phone Number",
    content: "(123) 456-7890",
    link: "tel:+1234567890",
  },
  {
    icon: Mail,
    title: "Email Address",
    content: "info@prestigeestates.com",
    link: "mailto:info@prestigeestates.com",
  },
  {
    icon: Clock,
    title: "Office Hours",
    content: "Mon - Fri: 9:00 AM - 6:00 PM\nSat: 10:00 AM - 4:00 PM",
  },
];

const timeSlots = [
  "9:00 AM",
  "10:00 AM",
  "11:00 AM",
  "12:00 PM",
  "1:00 PM",
  "2:00 PM",
  "3:00 PM",
  "4:00 PM",
  "5:00 PM",
];

export default function Contact() {
  const { toast } = useToast();
  const [bookingStep, setBookingStep] = useState(1);
  const [selectedDate, setSelectedDate] = useState<string>("");
  const [selectedTime, setSelectedTime] = useState<string>("");

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "Message Sent!",
      description: "We'll get back to you within 24 hours.",
    });
  };

  const handleBookingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "Consultation Booked!",
      description: `Your Zoom meeting is scheduled for ${selectedDate} at ${selectedTime}. Check your email for the meeting link.`,
    });
    setBookingStep(3);
  };

  // Generate next 14 days for date selection
  const generateDates = () => {
    const dates = [];
    const today = new Date();
    for (let i = 1; i <= 14; i++) {
      const date = new Date(today);
      date.setDate(today.getDate() + i);
      if (date.getDay() !== 0) { // Exclude Sundays
        dates.push({
          value: date.toISOString().split("T")[0],
          label: date.toLocaleDateString("en-US", {
            weekday: "short",
            month: "short",
            day: "numeric",
          }),
        });
      }
    }
    return dates;
  };

  const availableDates = generateDates();

  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Hero */}
      <section className="pt-32 pb-16 bg-secondary">
        <div className="container mx-auto px-6">
          <SectionHeading
            tagline="Contact Us"
            title="Let's Start the Conversation"
            description="Whether you have a question about our services or want to schedule a consultation, we're here to help."
          />
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16">
            {/* Contact Form */}
            <div>
              <h2 className="font-display text-2xl font-bold text-foreground mb-6">
                Send Us a Message
              </h2>
              <form onSubmit={handleContactSubmit} className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">
                      Full Name *
                    </label>
                    <Input placeholder="John Smith" required />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">
                      Email Address *
                    </label>
                    <Input type="email" placeholder="john@example.com" required />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Phone Number (Optional)
                  </label>
                  <Input type="tel" placeholder="(123) 456-7890" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    What can we help you with? *
                  </label>
                  <Textarea
                    placeholder="Tell us about your real estate needs..."
                    rows={5}
                    required
                  />
                </div>
                <Button type="submit" variant="gold" size="lg">
                  Send Message
                </Button>
              </form>
            </div>

            {/* Contact Info */}
            <div>
              <h2 className="font-display text-2xl font-bold text-foreground mb-6">
                Contact Information
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {contactInfo.map((info, index) => (
                  <div
                    key={index}
                    className="p-6 bg-secondary rounded-sm"
                  >
                    <div className="w-12 h-12 rounded-full bg-gradient-gold flex items-center justify-center mb-4">
                      <info.icon size={20} className="text-accent-foreground" />
                    </div>
                    <h3 className="font-semibold text-foreground mb-2">
                      {info.title}
                    </h3>
                    {info.link ? (
                      <a
                        href={info.link}
                        className="text-muted-foreground text-sm whitespace-pre-line hover:text-gold transition-elegant"
                      >
                        {info.content}
                      </a>
                    ) : (
                      <p className="text-muted-foreground text-sm whitespace-pre-line">
                        {info.content}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Zoom Booking Section */}
      <section className="py-20 bg-secondary">
        <div className="container mx-auto px-6">
          <div className="max-w-3xl mx-auto">
            <div className="text-center mb-12">
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-gold/10 rounded-full mb-6">
                <Video size={20} className="text-gold" />
                <span className="text-gold font-semibold">Zoom Consultation</span>
              </div>
              <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4">
                Schedule a Virtual Meeting
              </h2>
              <p className="text-muted-foreground">
                Book a free 30-minute consultation with one of our expert agents.
              </p>
            </div>

            {/* Booking Steps */}
            <div className="flex items-center justify-center gap-4 mb-12">
              {[1, 2, 3].map((step) => (
                <div key={step} className="flex items-center gap-2">
                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold ${
                      bookingStep >= step
                        ? "bg-gold text-accent-foreground"
                        : "bg-muted text-muted-foreground"
                    }`}
                  >
                    {step}
                  </div>
                  <span
                    className={`text-sm hidden sm:block ${
                      bookingStep >= step ? "text-foreground" : "text-muted-foreground"
                    }`}
                  >
                    {step === 1 ? "Choose Date & Time" : step === 2 ? "Your Details" : "Confirmation"}
                  </span>
                  {step < 3 && (
                    <ChevronRight size={16} className="text-muted-foreground hidden sm:block" />
                  )}
                </div>
              ))}
            </div>

            <div className="bg-card p-8 rounded-sm shadow-elegant">
              {/* Step 1: Date & Time Selection */}
              {bookingStep === 1 && (
                <div className="space-y-8">
                  <div>
                    <h3 className="font-semibold text-foreground mb-4 flex items-center gap-2">
                      <Calendar size={18} className="text-gold" />
                      Select a Date
                    </h3>
                    <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-3">
                      {availableDates.slice(0, 10).map((date) => (
                        <button
                          key={date.value}
                          onClick={() => setSelectedDate(date.value)}
                          className={`p-3 text-sm rounded-sm border transition-elegant ${
                            selectedDate === date.value
                              ? "border-gold bg-gold/10 text-foreground"
                              : "border-border hover:border-gold/50"
                          }`}
                        >
                          {date.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  {selectedDate && (
                    <div className="animate-fade-in">
                      <h3 className="font-semibold text-foreground mb-4 flex items-center gap-2">
                        <Clock size={18} className="text-gold" />
                        Select a Time
                      </h3>
                      <div className="grid grid-cols-3 sm:grid-cols-5 gap-3">
                        {timeSlots.map((time) => (
                          <button
                            key={time}
                            onClick={() => setSelectedTime(time)}
                            className={`p-3 text-sm rounded-sm border transition-elegant ${
                              selectedTime === time
                                ? "border-gold bg-gold/10 text-foreground"
                                : "border-border hover:border-gold/50"
                            }`}
                          >
                            {time}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  <div className="flex justify-end">
                    <Button
                      variant="gold"
                      disabled={!selectedDate || !selectedTime}
                      onClick={() => setBookingStep(2)}
                    >
                      Continue <ChevronRight size={18} />
                    </Button>
                  </div>
                </div>
              )}

              {/* Step 2: Contact Details */}
              {bookingStep === 2 && (
                <form onSubmit={handleBookingSubmit} className="space-y-6">
                  <div className="p-4 bg-secondary rounded-sm mb-6">
                    <p className="text-sm text-muted-foreground">
                      Booking for:{" "}
                      <span className="text-foreground font-medium">
                        {new Date(selectedDate).toLocaleDateString("en-US", {
                          weekday: "long",
                          month: "long",
                          day: "numeric",
                        })}{" "}
                        at {selectedTime}
                      </span>
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">
                        Full Name *
                      </label>
                      <Input placeholder="John Smith" required />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">
                        Email Address *
                      </label>
                      <Input type="email" placeholder="john@example.com" required />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">
                      Phone Number (Optional)
                    </label>
                    <Input type="tel" placeholder="(123) 456-7890" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">
                      Brief Message (Optional)
                    </label>
                    <Textarea
                      placeholder="Tell us what you'd like to discuss..."
                      rows={3}
                    />
                  </div>

                  <div className="flex justify-between">
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => setBookingStep(1)}
                    >
                      <ChevronLeft size={18} /> Back
                    </Button>
                    <Button type="submit" variant="gold">
                      Confirm Booking
                    </Button>
                  </div>
                </form>
              )}

              {/* Step 3: Confirmation */}
              {bookingStep === 3 && (
                <div className="text-center py-8 animate-fade-in">
                  <div className="w-16 h-16 rounded-full bg-gradient-gold flex items-center justify-center mx-auto mb-6">
                    <Video size={28} className="text-accent-foreground" />
                  </div>
                  <h3 className="font-display text-2xl font-bold text-foreground mb-4">
                    Booking Confirmed!
                  </h3>
                  <p className="text-muted-foreground mb-6">
                    Your Zoom consultation has been scheduled for{" "}
                    <span className="text-foreground font-medium">
                      {new Date(selectedDate).toLocaleDateString("en-US", {
                        weekday: "long",
                        month: "long",
                        day: "numeric",
                      })}{" "}
                      at {selectedTime}
                    </span>
                  </p>
                  <p className="text-sm text-muted-foreground mb-8">
                    A confirmation email with the Zoom meeting link has been sent to your email address.
                  </p>
                  <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <Button variant="outline" asChild>
                      <Link to="/">Return to Home</Link>
                    </Button>
                    <Button
                      variant="gold"
                      onClick={() => {
                        setBookingStep(1);
                        setSelectedDate("");
                        setSelectedTime("");
                      }}
                    >
                      Book Another Meeting
                    </Button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
