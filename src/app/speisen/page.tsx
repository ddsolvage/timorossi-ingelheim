import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function SpeisenPage() {
  const menuSections = [
    {
      id: "tapas",
      title: "Tapasfreuden",
      items: ["Patatas Bravas", "Gambas al Ajillo", "Pimientos de Padrón", "Chorizo al Vino", "Tortilla Española"]
    },
    {
      id: "weine",
      title: "Erlesene Weine",
      items: ["Rioja Crianza", "Verdejo aus Rueda", "Rosado aus Navarra", "Lokaler Riesling", "Primitivo aus Apulien"]
    },
    {
      id: "hauptgaenge",
      title: "Hauptgänge",
      items: ["Paella Valenciana (auf Vorbestellung)", "Dorade vom Grill mit Rosmarinkartoffeln", "Lammkarree in Kräuterkruste", "Veganes Gemüsecurry mit Basmatireis"]
    },
    {
      id: "desserts",
      title: "Süßer Abschluss",
      items: ["Crema Catalana", "Tarta de Santiago", "Mousse au Chocolat", "Saisonales Fruchtsorbet"]
    }
  ];

  return (
    <div className="container py-12 md:py-20">
      <header className="text-center mb-12">
        <h1 className="font-headline text-4xl font-bold md:text-5xl">Unsere Speisen</h1>
        <p className="mt-4 max-w-3xl mx-auto text-muted-foreground">
          Eine Reise durch die mediterrane Küche, zubereitet mit Leidenschaft und frischen Zutaten.
        </p>
      </header>

      <div className="space-y-12">
        {menuSections.map((section) => (
          <section key={section.id} id={section.id} className="scroll-mt-20">
            <h2 className="font-headline text-3xl font-semibold mb-6">{section.title}</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {section.items.map((item) => (
                <Card key={item}>
                  <CardHeader>
                    <CardTitle className="text-xl font-body font-semibold">{item}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground">
                      Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer nec odio. Praesent libero.
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
