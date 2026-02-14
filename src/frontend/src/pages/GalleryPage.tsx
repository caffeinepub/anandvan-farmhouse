import { useState } from 'react';
import { Dialog, DialogContent, DialogTrigger } from '@/components/ui/dialog';
import { X } from 'lucide-react';

const galleryImages = [
  {
    src: '/assets/generated/anandvan-gallery-01.dim_1600x1200.png',
    alt: 'ANANDVAN Farmhouse - Outdoor Seating Area',
    title: 'Cozy Outdoor Seating',
  },
  {
    src: '/assets/generated/anandvan-gallery-02.dim_1600x1200.png',
    alt: 'ANANDVAN Farmhouse - Exterior View',
    title: 'Farmhouse Exterior',
  },
  {
    src: '/assets/generated/anandvan-gallery-03.dim_1600x1200.png',
    alt: 'ANANDVAN Farmhouse - Evening Ambience',
    title: 'Evening Ambience',
  },
  {
    src: '/assets/generated/anandvan-hero.dim_1920x1080.png',
    alt: 'ANANDVAN Farmhouse - Scenic View',
    title: 'Scenic Landscape',
  },
];

export default function GalleryPage() {
  const [selectedImage, setSelectedImage] = useState<number | null>(null);

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="py-16 md:py-24 bg-gradient-to-b from-muted/30 to-background">
        <div className="container">
          <div className="max-w-3xl mx-auto text-center space-y-6">
            <h1 className="font-serif text-4xl md:text-5xl font-bold text-primary">
              Gallery
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Explore the beauty and charm of ANANDVAN Farmhouse through our collection of images
            </p>
          </div>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="py-16 md:py-24">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {galleryImages.map((image, index) => (
              <Dialog key={index}>
                <DialogTrigger asChild>
                  <div
                    className="group relative aspect-[4/3] overflow-hidden rounded-lg cursor-pointer shadow-md hover:shadow-warm transition-all"
                    onClick={() => setSelectedImage(index)}
                  >
                    <img
                      src={image.src}
                      alt={image.alt}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/0 to-black/0 opacity-0 group-hover:opacity-100 transition-opacity">
                      <div className="absolute bottom-0 left-0 right-0 p-4">
                        <p className="text-white font-serif text-lg font-semibold">
                          {image.title}
                        </p>
                      </div>
                    </div>
                  </div>
                </DialogTrigger>
                <DialogContent className="max-w-5xl w-full p-0 bg-black/95 border-0">
                  <div className="relative">
                    <img
                      src={image.src}
                      alt={image.alt}
                      className="w-full h-auto max-h-[90vh] object-contain"
                    />
                    <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-6">
                      <h3 className="text-white font-serif text-2xl font-semibold">
                        {image.title}
                      </h3>
                    </div>
                  </div>
                </DialogContent>
              </Dialog>
            ))}
          </div>
        </div>
      </section>

      {/* Additional Info Section */}
      <section className="py-16 md:py-24 bg-muted/30">
        <div className="container">
          <div className="max-w-3xl mx-auto text-center space-y-6">
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-primary">
              See It for Yourself
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              These images capture just a glimpse of what ANANDVAN has to offer. We invite you to visit 
              and experience the beauty, tranquility, and warmth of our farmhouse in person. Every season 
              brings its own charm, and every corner tells a story.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              Whether you're planning a celebration, a corporate event, or a peaceful retreat, ANANDVAN 
              provides the perfect backdrop for creating lasting memories.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}

