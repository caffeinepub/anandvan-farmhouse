import { Card, CardContent } from '@/components/ui/card';
import { Heart, TreePine, Home, Star } from 'lucide-react';

export default function AboutPage() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="py-16 md:py-24 bg-gradient-to-b from-muted/30 to-background">
        <div className="container">
          <div className="max-w-3xl mx-auto text-center space-y-6">
            <h1 className="font-serif text-4xl md:text-5xl font-bold text-primary">
              About ANANDVAN Farmhouse
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed">
              A sanctuary where nature meets comfort, creating unforgettable moments for you and your loved ones
            </p>
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-16 md:py-24">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h2 className="font-serif text-3xl md:text-4xl font-bold">Our Story</h2>
              <p className="text-muted-foreground leading-relaxed">
                ANANDVAN, meaning "Forest of Joy," was born from a vision to create a space where people could 
                reconnect with nature while enjoying modern comforts. Our farmhouse stands as a testament to 
                sustainable living and mindful hospitality.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Set amidst lush greenery and serene landscapes, ANANDVAN offers a unique escape from the hustle 
                of city life. Every corner of our property has been thoughtfully designed to provide you with 
                peace, privacy, and the perfect backdrop for your special moments.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Whether you're celebrating a milestone, hosting a corporate event, or simply seeking a weekend 
                retreat, ANANDVAN welcomes you with open arms and warm hospitality.
              </p>
            </div>
            <div className="relative h-[500px] rounded-lg overflow-hidden shadow-warm">
              <img
                src="/assets/generated/anandvan-gallery-02.dim_1600x1200.png"
                alt="ANANDVAN Farmhouse Exterior"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-16 md:py-24 bg-muted/30">
        <div className="container">
          <div className="text-center space-y-4 mb-12">
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-primary">
              What We Stand For
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Our core values guide everything we do at ANANDVAN
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className="text-center border-2">
              <CardContent className="pt-8 pb-6 space-y-4">
                <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto">
                  <Heart className="h-8 w-8 text-primary" />
                </div>
                <h3 className="font-serif text-xl font-semibold">Hospitality</h3>
                <p className="text-sm text-muted-foreground">
                  Treating every guest like family with warmth and care
                </p>
              </CardContent>
            </Card>

            <Card className="text-center border-2">
              <CardContent className="pt-8 pb-6 space-y-4">
                <div className="w-16 h-16 rounded-full bg-secondary/10 flex items-center justify-center mx-auto">
                  <TreePine className="h-8 w-8 text-secondary" />
                </div>
                <h3 className="font-serif text-xl font-semibold">Sustainability</h3>
                <p className="text-sm text-muted-foreground">
                  Preserving nature while providing modern comforts
                </p>
              </CardContent>
            </Card>

            <Card className="text-center border-2">
              <CardContent className="pt-8 pb-6 space-y-4">
                <div className="w-16 h-16 rounded-full bg-accent/10 flex items-center justify-center mx-auto">
                  <Home className="h-8 w-8 text-accent" />
                </div>
                <h3 className="font-serif text-xl font-semibold">Comfort</h3>
                <p className="text-sm text-muted-foreground">
                  Creating a home away from home experience
                </p>
              </CardContent>
            </Card>

            <Card className="text-center border-2">
              <CardContent className="pt-8 pb-6 space-y-4">
                <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto">
                  <Star className="h-8 w-8 text-primary" />
                </div>
                <h3 className="font-serif text-xl font-semibold">Excellence</h3>
                <p className="text-sm text-muted-foreground">
                  Delivering exceptional experiences every time
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Perfect For Section */}
      <section className="py-16 md:py-24">
        <div className="container">
          <div className="max-w-4xl mx-auto">
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-center mb-12 text-primary">
              Perfect For Every Occasion
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-3">
                <h3 className="font-serif text-xl font-semibold">Celebrations & Events</h3>
                <ul className="space-y-2 text-muted-foreground">
                  <li className="flex items-start">
                    <span className="text-primary mr-2">•</span>
                    <span>Weddings and pre-wedding functions</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-primary mr-2">•</span>
                    <span>Birthday parties and anniversaries</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-primary mr-2">•</span>
                    <span>Family reunions and get-togethers</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-primary mr-2">•</span>
                    <span>Festival celebrations</span>
                  </li>
                </ul>
              </div>

              <div className="space-y-3">
                <h3 className="font-serif text-xl font-semibold">Corporate & Groups</h3>
                <ul className="space-y-2 text-muted-foreground">
                  <li className="flex items-start">
                    <span className="text-primary mr-2">•</span>
                    <span>Team building retreats</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-primary mr-2">•</span>
                    <span>Corporate off-sites and workshops</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-primary mr-2">•</span>
                    <span>School and college picnics</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-primary mr-2">•</span>
                    <span>Photography and film shoots</span>
                  </li>
                </ul>
              </div>

              <div className="space-y-3">
                <h3 className="font-serif text-xl font-semibold">Leisure & Relaxation</h3>
                <ul className="space-y-2 text-muted-foreground">
                  <li className="flex items-start">
                    <span className="text-primary mr-2">•</span>
                    <span>Weekend getaways</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-primary mr-2">•</span>
                    <span>Nature walks and bird watching</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-primary mr-2">•</span>
                    <span>Yoga and meditation retreats</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-primary mr-2">•</span>
                    <span>Peaceful staycations</span>
                  </li>
                </ul>
              </div>

              <div className="space-y-3">
                <h3 className="font-serif text-xl font-semibold">Special Experiences</h3>
                <ul className="space-y-2 text-muted-foreground">
                  <li className="flex items-start">
                    <span className="text-primary mr-2">•</span>
                    <span>Farm-to-table dining experiences</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-primary mr-2">•</span>
                    <span>Bonfire nights under the stars</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-primary mr-2">•</span>
                    <span>Outdoor games and activities</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-primary mr-2">•</span>
                    <span>Cultural and artistic gatherings</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

