import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import {
  Wifi,
  Car,
  Utensils,
  Music,
  Bed,
  Droplets,
  Lightbulb,
  Trees,
  Users,
  Flame,
  Camera,
  Wind,
} from 'lucide-react';

const amenities = [
  {
    category: 'Outdoor Spaces',
    icon: Trees,
    items: [
      'Spacious lawn area (perfect for events)',
      'Garden with seasonal flowers',
      'Shaded seating areas',
      'Open-air dining space',
      'Bonfire pit',
      'Children\'s play area',
    ],
  },
  {
    category: 'Indoor Facilities',
    icon: Bed,
    items: [
      'Comfortable bedrooms with AC',
      'Spacious living and dining hall',
      'Modern kitchen facilities',
      'Clean washrooms and bathrooms',
      'Indoor games room',
      'Cozy reading nook',
    ],
  },
  {
    category: 'Event Amenities',
    icon: Music,
    items: [
      'Sound system and speakers',
      'Decorative lighting options',
      'Tables and seating arrangements',
      'Stage/performance area',
      'Projector and screen',
      'Power backup',
    ],
  },
  {
    category: 'Dining & Kitchen',
    icon: Utensils,
    items: [
      'Fully equipped kitchen',
      'Dining tables and chairs',
      'Refrigerator and freezer',
      'Cooking utensils and crockery',
      'BBQ grill setup',
      'Water purifier',
    ],
  },
  {
    category: 'Connectivity & Comfort',
    icon: Wifi,
    items: [
      'High-speed WiFi',
      'Air conditioning in rooms',
      'Ceiling fans throughout',
      'Hot water facility',
      'First aid kit',
      '24/7 caretaker support',
    ],
  },
  {
    category: 'Parking & Access',
    icon: Car,
    items: [
      'Ample parking space',
      'Easy vehicle access',
      'Well-lit pathways',
      'Security arrangements',
      'Wheelchair accessible areas',
      'Covered parking option',
    ],
  },
];

const highlights = [
  { label: 'Capacity', value: '50-100 guests', icon: Users },
  { label: 'Lighting', value: 'Ambient & Festive', icon: Lightbulb },
  { label: 'Water Supply', value: '24/7 Available', icon: Droplets },
  { label: 'Bonfire', value: 'Available on Request', icon: Flame },
  { label: 'Photography', value: 'Scenic Spots', icon: Camera },
  { label: 'Fresh Air', value: 'Natural Ventilation', icon: Wind },
];

export default function AmenitiesPage() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="py-16 md:py-24 bg-gradient-to-b from-muted/30 to-background">
        <div className="container">
          <div className="max-w-3xl mx-auto text-center space-y-6">
            <h1 className="font-serif text-4xl md:text-5xl font-bold text-primary">
              Amenities & Facilities
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Everything you need for a comfortable and memorable experience at ANANDVAN Farmhouse
            </p>
          </div>
        </div>
      </section>

      {/* Highlights Section */}
      <section className="py-12 bg-primary/5">
        <div className="container">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {highlights.map((highlight) => {
              const Icon = highlight.icon;
              return (
                <div key={highlight.label} className="text-center space-y-2">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mx-auto">
                    <Icon className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <p className="text-xs font-medium text-muted-foreground">{highlight.label}</p>
                    <p className="text-sm font-semibold">{highlight.value}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Amenities Grid */}
      <section className="py-16 md:py-24">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {amenities.map((amenity) => {
              const Icon = amenity.icon;
              return (
                <Card key={amenity.category} className="border-2 hover:shadow-warm transition-shadow">
                  <CardHeader>
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                        <Icon className="h-5 w-5 text-primary" />
                      </div>
                      <CardTitle className="font-serif text-xl">{amenity.category}</CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2">
                      {amenity.items.map((item, index) => (
                        <li key={index} className="flex items-start text-sm text-muted-foreground">
                          <span className="text-primary mr-2 mt-1">✓</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Additional Features */}
      <section className="py-16 md:py-24 bg-muted/30">
        <div className="container">
          <div className="max-w-4xl mx-auto">
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-center mb-8 text-primary">
              Additional Features
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card className="border-2">
                <CardHeader>
                  <CardTitle className="font-serif">Customizable Setups</CardTitle>
                </CardHeader>
                <CardContent className="space-y-2 text-sm text-muted-foreground">
                  <p>We can arrange the space according to your event needs:</p>
                  <div className="flex flex-wrap gap-2 mt-3">
                    <Badge variant="secondary">Wedding Setup</Badge>
                    <Badge variant="secondary">Corporate Layout</Badge>
                    <Badge variant="secondary">Party Arrangement</Badge>
                    <Badge variant="secondary">Casual Seating</Badge>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-2">
                <CardHeader>
                  <CardTitle className="font-serif">Catering Options</CardTitle>
                </CardHeader>
                <CardContent className="space-y-2 text-sm text-muted-foreground">
                  <p>Flexible dining arrangements to suit your preferences:</p>
                  <ul className="space-y-1 mt-3">
                    <li className="flex items-start">
                      <span className="text-primary mr-2">•</span>
                      <span>Bring your own caterer</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-primary mr-2">•</span>
                      <span>Use our kitchen facilities</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-primary mr-2">•</span>
                      <span>Recommended caterer list available</span>
                    </li>
                  </ul>
                </CardContent>
              </Card>

              <Card className="border-2">
                <CardHeader>
                  <CardTitle className="font-serif">Entertainment</CardTitle>
                </CardHeader>
                <CardContent className="space-y-2 text-sm text-muted-foreground">
                  <p>Keep your guests entertained with various options:</p>
                  <ul className="space-y-1 mt-3">
                    <li className="flex items-start">
                      <span className="text-primary mr-2">•</span>
                      <span>Indoor and outdoor games</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-primary mr-2">•</span>
                      <span>Music system for DJ/live performances</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-primary mr-2">•</span>
                      <span>Bonfire setup for evening gatherings</span>
                    </li>
                  </ul>
                </CardContent>
              </Card>

              <Card className="border-2">
                <CardHeader>
                  <CardTitle className="font-serif">Safety & Security</CardTitle>
                </CardHeader>
                <CardContent className="space-y-2 text-sm text-muted-foreground">
                  <p>Your safety and comfort are our top priorities:</p>
                  <ul className="space-y-1 mt-3">
                    <li className="flex items-start">
                      <span className="text-primary mr-2">•</span>
                      <span>24/7 caretaker on premises</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-primary mr-2">•</span>
                      <span>First aid kit and emergency contacts</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-primary mr-2">•</span>
                      <span>Well-lit pathways and common areas</span>
                    </li>
                  </ul>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

