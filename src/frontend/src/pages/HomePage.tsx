import { Link } from '@tanstack/react-router';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Leaf, Users, Calendar, Sparkles } from 'lucide-react';

export default function HomePage() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative h-[600px] md:h-[700px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="/assets/generated/anandvan-hero.dim_1920x1080.png"
            alt="ANANDVAN Farmhouse"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/30 to-black/50" />
        </div>
        <div className="relative z-10 container text-center text-white space-y-6 px-4">
          <h1 className="font-serif text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight">
            Welcome to ANANDVAN
          </h1>
          <p className="text-lg md:text-xl lg:text-2xl max-w-2xl mx-auto text-white/90">
            Your perfect rustic retreat surrounded by nature's tranquility
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
            <Link to="/contact">
              <Button size="lg" className="bg-primary hover:bg-primary/90 text-lg px-8">
                Book Your Stay
              </Button>
            </Link>
            <Link to="/gallery">
              <Button size="lg" variant="outline" className="text-lg px-8 bg-white/10 backdrop-blur-sm border-white/30 text-white hover:bg-white/20">
                View Gallery
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 md:py-24 bg-background">
        <div className="container">
          <div className="text-center space-y-4 mb-12">
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-primary">
              Why Choose ANANDVAN?
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Experience the perfect blend of rustic charm and modern comfort in a serene natural setting
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className="border-2 hover:shadow-warm transition-shadow">
              <CardHeader>
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                  <Leaf className="h-6 w-6 text-primary" />
                </div>
                <CardTitle className="font-serif">Natural Beauty</CardTitle>
                <CardDescription>
                  Surrounded by lush greenery and peaceful landscapes
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="border-2 hover:shadow-warm transition-shadow">
              <CardHeader>
                <div className="w-12 h-12 rounded-full bg-secondary/10 flex items-center justify-center mb-4">
                  <Users className="h-6 w-6 text-secondary" />
                </div>
                <CardTitle className="font-serif">Perfect for Events</CardTitle>
                <CardDescription>
                  Ideal venue for weddings, parties, and family gatherings
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="border-2 hover:shadow-warm transition-shadow">
              <CardHeader>
                <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center mb-4">
                  <Calendar className="h-6 w-6 text-accent" />
                </div>
                <CardTitle className="font-serif">Flexible Booking</CardTitle>
                <CardDescription>
                  Day visits, overnight stays, and extended bookings available
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="border-2 hover:shadow-warm transition-shadow">
              <CardHeader>
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                  <Sparkles className="h-6 w-6 text-primary" />
                </div>
                <CardTitle className="font-serif">Modern Amenities</CardTitle>
                <CardDescription>
                  All the comforts you need for a memorable experience
                </CardDescription>
              </CardHeader>
            </Card>
          </div>
        </div>
      </section>

      {/* About Preview Section */}
      <section className="py-16 md:py-24 bg-muted/30">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h2 className="font-serif text-3xl md:text-4xl font-bold text-primary">
                Discover Your Peaceful Escape
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                ANANDVAN Farmhouse is more than just a venue—it's an experience. Nestled in the heart of nature, 
                our farmhouse offers the perfect blend of rustic charm and modern comfort. Whether you're planning 
                a special celebration, a corporate retreat, or simply seeking a peaceful getaway, ANANDVAN provides 
                the ideal setting.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                With sprawling lawns, cozy indoor spaces, and breathtaking natural surroundings, every moment at 
                ANANDVAN is designed to create lasting memories.
              </p>
              <Link to="/about">
                <Button variant="outline" size="lg" className="border-primary text-primary hover:bg-primary hover:text-primary-foreground">
                  Learn More About Us
                </Button>
              </Link>
            </div>
            <div className="relative h-[400px] rounded-lg overflow-hidden shadow-warm">
              <img
                src="/assets/generated/anandvan-gallery-01.dim_1600x1200.png"
                alt="ANANDVAN Farmhouse View"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-24 bg-primary text-primary-foreground">
        <div className="container text-center space-y-6">
          <h2 className="font-serif text-3xl md:text-4xl font-bold">
            Ready to Experience ANANDVAN?
          </h2>
          <p className="text-lg max-w-2xl mx-auto opacity-90">
            Book your visit today and discover the perfect blend of nature, comfort, and tranquility
          </p>
          <Link to="/contact">
            <Button size="lg" variant="secondary" className="text-lg px-8">
              Get in Touch
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}

