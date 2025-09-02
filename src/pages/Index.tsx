import Hero from "@/components/Hero";
import ProductCard from "@/components/ProductCard";
import { products } from "@/data/products";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

const Index = () => {
  // Get featured products (first 6)
  const featuredProducts = products.slice(0, 6);
  
  // Get sale products
  const saleProducts = products.filter(p => p.originalPrice);

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <Hero />

      {/* Featured Products Section */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <Badge variant="secondary" className="mb-4">
              Productos Destacados
            </Badge>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Lo Más Popular
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Descubre los productos más vendidos y mejor valorados por nuestros clientes
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          <div className="text-center">
            <Button size="lg" variant="outline">
              Ver Todos los Productos
            </Button>
          </div>
        </div>
      </section>

      {/* Sale Section */}
      {saleProducts.length > 0 && (
        <section className="py-16 bg-muted/30">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <Badge className="mb-4 bg-sale text-sale-foreground">
                🔥 Ofertas Especiales
              </Badge>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
                Descuentos Increíbles
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Aprovecha estas ofertas limitadas en productos seleccionados
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {saleProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Categories Section */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Explora por Categorías
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Encuentra exactamente lo que buscas en nuestras categorías organizadas
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {['Audio', 'Wearables', 'Computadoras', 'Smartphones', 'Gaming', 'Tablets'].map((category) => (
              <Button
                key={category}
                variant="outline"
                className="h-20 text-lg font-medium hover:bg-primary hover:text-primary-foreground transition-colors"
              >
                {category}
              </Button>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="py-16 bg-gradient-secondary">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="text-3xl font-bold text-foreground mb-4">
              Mantente Actualizado
            </h2>
            <p className="text-muted-foreground mb-8">
              Suscríbete a nuestro newsletter y sé el primero en conocer nuestras ofertas y nuevos productos
            </p>
            <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Tu email"
                className="flex-1 px-4 py-3 rounded-md border border-border bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
              />
              <Button size="lg" className="px-8">
                Suscribirse
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Index;
