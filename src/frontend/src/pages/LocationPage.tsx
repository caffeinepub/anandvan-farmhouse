import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { MapPin, Car, Train, Plane, Navigation } from 'lucide-react';

export default function LocationPage() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="py-16 md:py-24 bg-gradient-to-b from-muted/30 to-background">
        <div className="container">
          <div className="max-w-3xl mx-auto text-center space-y-6">
            <h1 className="font-serif text-4xl md:text-5xl font-bold text-primary">
              Location & How to Reach
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Find your way to ANANDVAN Farmhouse - easily accessible yet peacefully secluded
            </p>
          </div>
        </div>
      </section>

      {/* Location Visual */}
      <section className="py-12">
        <div className="container">
          <div className="relative h-[400px] md:h-[500px] rounded-lg overflow-hidden shadow-warm">
            <img
              src="/assets/generated/anandvan-location-illustration.dim_1600x900.png"
              alt="Location Map Illustration"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-8 text-white">
              <div className="flex items-start space-x-3">
                <MapPin className="h-6 w-6 flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-serif text-2xl font-semibold mb-2">ANANDVAN Farmhouse</h3>
                  <p className="text-white/90">Village Road, Near Green Valley, District, State - 123456</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How to Reach */}
      <section className="py-16 md:py-24">
        <div className="container">
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-center mb-12 text-primary">
            How to Reach Us
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            <Card className="border-2 hover:shadow-warm transition-shadow">
              <CardHeader>
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                  <Car className="h-6 w-6 text-primary" />
                </div>
                <CardTitle className="font-serif">By Car</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3 text-sm text-muted-foreground">
                <p>
                  <strong className="text-foreground">From City Center:</strong> Approximately 45 minutes 
                  via Main Highway. Take Exit 12 and follow signs to Green Valley.
                </p>
                <p>
                  <strong className="text-foreground">Parking:</strong> Ample parking space available 
                  on-site for all guests.
                </p>
                <p className="text-xs italic">GPS coordinates available upon booking confirmation.</p>
              </CardContent>
            </Card>

            <Card className="border-2 hover:shadow-warm transition-shadow">
              <CardHeader>
                <div className="w-12 h-12 rounded-full bg-secondary/10 flex items-center justify-center mb-4">
                  <Train className="h-6 w-6 text-secondary" />
                </div>
                <CardTitle className="font-serif">By Train</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3 text-sm text-muted-foreground">
                <p>
                  <strong className="text-foreground">Nearest Station:</strong> Green Valley Railway 
                  Station (15 km away, approximately 25 minutes by taxi).
                </p>
                <p>
                  <strong className="text-foreground">Pick-up:</strong> We can arrange pick-up services 
                  from the station upon request.
                </p>
                <p className="text-xs italic">Please inform us of your arrival time in advance.</p>
              </CardContent>
            </Card>

            <Card className="border-2 hover:shadow-warm transition-shadow">
              <CardHeader>
                <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center mb-4">
                  <Plane className="h-6 w-6 text-accent" />
                </div>
                <CardTitle className="font-serif">By Air</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3 text-sm text-muted-foreground">
                <p>
                  <strong className="text-foreground">Nearest Airport:</strong> City International 
                  Airport (60 km away, approximately 1.5 hours by car).
                </p>
                <p>
                  <strong className="text-foreground">Transfer:</strong> Taxi services and rental cars 
                  readily available at the airport.
                </p>
                <p className="text-xs italic">Airport pick-up can be arranged for groups.</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Directions & Tips */}
      <section className="py-16 md:py-24 bg-muted/30">
        <div className="container">
          <div className="max-w-4xl mx-auto">
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-center mb-12 text-primary">
              Travel Tips & Directions
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <Card className="border-2">
                <CardHeader>
                  <div className="flex items-center space-x-3">
                    <Navigation className="h-6 w-6 text-primary" />
                    <CardTitle className="font-serif">Detailed Directions</CardTitle>
                  </div>
                </CardHeader>
                <CardContent className="space-y-3 text-sm text-muted-foreground">
                  <ol className="space-y-2 list-decimal list-inside">
                    <li>Take Main Highway towards Green Valley</li>
                    <li>Exit at Junction 12 (Green Valley Exit)</li>
                    <li>Turn right onto Village Road</li>
                    <li>Continue for 5 km past the market area</li>
                    <li>Look for ANANDVAN signboard on the left</li>
                    <li>Turn left and follow the path to the farmhouse</li>
                  </ol>
                  <p className="text-xs italic mt-4">
                    Detailed maps and GPS coordinates will be shared upon booking confirmation.
                  </p>
                </CardContent>
              </Card>

              <Card className="border-2">
                <CardHeader>
                  <CardTitle className="font-serif">Important Notes</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3 text-sm text-muted-foreground">
                  <ul className="space-y-2">
                    <li className="flex items-start">
                      <span className="text-primary mr-2">•</span>
                      <span>
                        <strong className="text-foreground">Best Time to Travel:</strong> Daytime 
                        travel recommended for first-time visitors
                      </span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-primary mr-2">•</span>
                      <span>
                        <strong className="text-foreground">Road Conditions:</strong> Well-maintained 
                        roads, suitable for all vehicle types
                      </span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-primary mr-2">•</span>
                      <span>
                        <strong className="text-foreground">Mobile Network:</strong> Good connectivity 
                        available throughout the route
                      </span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-primary mr-2">•</span>
                      <span>
                        <strong className="text-foreground">Assistance:</strong> Call us if you need 
                        help finding the location
                      </span>
                    </li>
                  </ul>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Nearby Landmarks */}
      <section className="py-16 md:py-24">
        <div className="container">
          <div className="max-w-3xl mx-auto">
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-center mb-8 text-primary">
              Nearby Landmarks
            </h2>
            <div className="space-y-4">
              <div className="flex items-start space-x-4 p-4 rounded-lg bg-muted/30">
                <MapPin className="h-5 w-5 text-primary mt-1 flex-shrink-0" />
                <div>
                  <h4 className="font-semibold mb-1">Green Valley Market</h4>
                  <p className="text-sm text-muted-foreground">5 km before the farmhouse - Good landmark for navigation</p>
                </div>
              </div>
              <div className="flex items-start space-x-4 p-4 rounded-lg bg-muted/30">
                <MapPin className="h-5 w-5 text-primary mt-1 flex-shrink-0" />
                <div>
                  <h4 className="font-semibold mb-1">Village Temple</h4>
                  <p className="text-sm text-muted-foreground">2 km before the farmhouse - Visible from the main road</p>
                </div>
              </div>
              <div className="flex items-start space-x-4 p-4 rounded-lg bg-muted/30">
                <MapPin className="h-5 w-5 text-primary mt-1 flex-shrink-0" />
                <div>
                  <h4 className="font-semibold mb-1">Petrol Pump</h4>
                  <p className="text-sm text-muted-foreground">3 km before the farmhouse - Last fuel station before arrival</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

