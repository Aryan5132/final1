import Navigation from "@/components/Navigation";
import { MapPin, Navigation as NavigationIcon, Users, Zap } from "lucide-react";

const About = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-background to-secondary/20">
      <Navigation />
      
      <main className="container mx-auto px-4 py-12">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl font-bold text-foreground mb-6">About Campus Navigator</h1>
          
          <div className="bg-card rounded-2xl p-8 shadow-elevation border border-border/50 mb-8">
            <p className="text-lg text-muted-foreground mb-4">
              MIT-ADT Campus Navigator is your comprehensive guide to navigating the vast MIT-ADT University campus. 
              Using real-time GPS tracking and interactive maps, we help students, faculty, and visitors find their way around easily.
            </p>
            <p className="text-lg text-muted-foreground">
              Our mission is to make campus navigation seamless and efficient, saving you time and helping you discover all the amazing facilities MIT-ADT has to offer.
            </p>
          </div>

          <h2 className="text-3xl font-bold text-foreground mb-6">Key Features</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
            <div className="bg-card rounded-xl p-6 shadow-elevation border border-border/50">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                  <MapPin className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-xl font-semibold text-foreground">Interactive Map</h3>
              </div>
              <p className="text-muted-foreground">
                Navigate through the campus with our detailed interactive map showing all major buildings, facilities, and points of interest.
              </p>
            </div>

            <div className="bg-card rounded-xl p-6 shadow-elevation border border-border/50">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center">
                  <NavigationIcon className="h-6 w-6 text-accent" />
                </div>
                <h3 className="text-xl font-semibold text-foreground">Real-time GPS</h3>
              </div>
              <p className="text-muted-foreground">
                Track your current location in real-time and get turn-by-turn directions to your destination.
              </p>
            </div>

            <div className="bg-card rounded-xl p-6 shadow-elevation border border-border/50">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                  <Users className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-xl font-semibold text-foreground">Easy Search</h3>
              </div>
              <p className="text-muted-foreground">
                Quickly find any building, hostel, canteen, or facility with our smart search feature.
              </p>
            </div>

            <div className="bg-card rounded-xl p-6 shadow-elevation border border-border/50">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center">
                  <Zap className="h-6 w-6 text-accent" />
                </div>
                <h3 className="text-xl font-semibold text-foreground">Fast & Reliable</h3>
              </div>
              <p className="text-muted-foreground">
                Built with modern technology to ensure fast loading times and accurate navigation data.
              </p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default About;
