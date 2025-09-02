import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ShoppingBag, Star, Truck } from "lucide-react";

const Hero = () => {
  return (
    <section className="relative overflow-hidden bg-gradient-hero text-primary-foreground">
      <div className="container mx-auto px-4 py-16 md:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Hero Content */}
          <div className="space-y-8">
            <div className="space-y-4">
              <Badge className="bg-primary-foreground/20 text-primary-foreground border-primary-foreground/30">
                ✨ Nuevos productos disponibles
              </Badge>
              <h1 className="text-4xl md:text-6xl font-bold leading-tight">
                La mejor tecnología
                <span className="block text-transparent bg-gradient-to-r from-white to-white/70 bg-clip-text">
                  al mejor precio
                </span>
              </h1>
              <p className="text-lg md:text-xl text-primary-foreground/90 max-w-lg">
                Descubre nuestra colección de productos tecnológicos premium con las mejores ofertas del mercado.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" variant="secondary" className="group">
                <ShoppingBag className="mr-2 h-5 w-5 group-hover:scale-110 transition-transform" />
                Explorar Productos
              </Button>
              <Button size="lg" variant="outline" className="border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10">
                Ver Ofertas
              </Button>
            </div>

            {/* Features */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-8">
              <div className="flex items-center space-x-3">
                <div className="flex-shrink-0 w-10 h-10 bg-primary-foreground/20 rounded-full flex items-center justify-center">
                  <Truck className="h-5 w-5" />
                </div>
                <div>
                  <p className="font-medium">Envío Gratis</p>
                  <p className="text-sm text-primary-foreground/70">En pedidos +€50</p>
                </div>
              </div>
              
              <div className="flex items-center space-x-3">
                <div className="flex-shrink-0 w-10 h-10 bg-primary-foreground/20 rounded-full flex items-center justify-center">
                  <Star className="h-5 w-5" />
                </div>
                <div>
                  <p className="font-medium">Garantía Premium</p>
                  <p className="text-sm text-primary-foreground/70">2 años incluidos</p>
                </div>
              </div>
              
              <div className="flex items-center space-x-3">
                <div className="flex-shrink-0 w-10 h-10 bg-primary-foreground/20 rounded-full flex items-center justify-center">
                  <ShoppingBag className="h-5 w-5" />
                </div>
                <div>
                  <p className="font-medium">Devoluciones</p>
                  <p className="text-sm text-primary-foreground/70">30 días gratis</p>
                </div>
              </div>
            </div>
          </div>

          {/* Hero Stats */}
          <div className="lg:flex justify-center">
            <div className="grid grid-cols-2 gap-6">
              <div className="bg-primary-foreground/10 backdrop-blur-sm rounded-2xl p-6 text-center border border-primary-foreground/20">
                <div className="text-3xl font-bold mb-2">1000+</div>
                <div className="text-sm text-primary-foreground/70">Productos</div>
              </div>
              
              <div className="bg-primary-foreground/10 backdrop-blur-sm rounded-2xl p-6 text-center border border-primary-foreground/20">
                <div className="text-3xl font-bold mb-2">50K+</div>
                <div className="text-sm text-primary-foreground/70">Clientes</div>
              </div>
              
              <div className="bg-primary-foreground/10 backdrop-blur-sm rounded-2xl p-6 text-center border border-primary-foreground/20">
                <div className="text-3xl font-bold mb-2">4.9★</div>
                <div className="text-sm text-primary-foreground/70">Valoración</div>
              </div>
              
              <div className="bg-primary-foreground/10 backdrop-blur-sm rounded-2xl p-6 text-center border border-primary-foreground/20">
                <div className="text-3xl font-bold mb-2">24h</div>
                <div className="text-sm text-primary-foreground/70">Soporte</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Decorative Elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-primary-foreground/5 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-primary-foreground/5 rounded-full blur-3xl"></div>
      </div>
    </section>
  );
};

export default Hero;