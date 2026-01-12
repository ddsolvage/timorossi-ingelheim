import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

export default function KunstPage() {
  const artImage = PlaceHolderImages.find((img) => img.id === 'art');
  const artistImage = { imageUrl: "https://picsum.photos/seed/artist/400/400", description: "Portrait of an artist", imageHint: "artist portrait", blurDataURL: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAIAAAACCAYAAABytg0kAAAACXBIWXMAAAsTAAALEwEAmpwYAAAAFUlEQVR4nGP0z8hY8f//P4P/AwMDACiFAw1qkfNnAAAAAElFTkSuQmCC"};

  return (
    <div className="container py-12 md:py-20">
      <header className="text-center mb-12">
        <h1 className="font-headline text-4xl font-bold md:text-5xl">Kunst im Timorossi</h1>
        <p className="mt-4 max-w-3xl mx-auto text-muted-foreground">
          Ein Fest für den Gaumen und die Augen. Genuss ist eine Kunst – und Kunst ein Genuss.
        </p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        <div className="lg:col-span-2 space-y-6 prose prose-lg max-w-none prose-p:text-muted-foreground">
          <h2 className="font-headline text-3xl font-semibold not-prose">Die Symbiose von Kunst und Kulinarik</h2>
          <p>
            Im Timorossi verschmelzen Genuss und Inspiration. Unsere Wände sind mehr als nur Dekoration – sie sind eine Leinwand für faszinierende Kunstfotografie. Die wechselnden Ausstellungen entführen Sie auf eine visuelle Reise, oft inspiriert von der lebendigen Kultur und den Farben mediterraner Städte wie Barcelona.
          </p>
          {artImage && (
            <div className="relative w-full aspect-video rounded-lg overflow-hidden shadow-lg not-prose">
              <Image 
                src={artImage.imageUrl}
                alt={artImage.description}
                fill
                className="object-cover"
                data-ai-hint={artImage.imageHint}
                placeholder="blur"
                blurDataURL={artImage.blurDataURL}
              />
            </div>
          )}
          <p>
            Jedes Werk ist ein sorgfältig ausgewählter Fine-Art-Druck, präsentiert auf hochwertigem Alu-Dibond, der die Tiefe und Brillanz der Farben unterstreicht. Diese Stücke schaffen eine einzigartige, kultivierte Atmosphäre, die unser kulinarisches Angebot perfekt ergänzt.
          </p>
          <p>
            Alle ausgestellten Kunstwerke sind käuflich zu erwerben. Wenn ein Bild Ihr Herz berührt, sprechen Sie uns gerne an.
          </p>
           <div className="not-prose">
                <Button asChild size="lg" className="mt-6">
                    <Link href="/kontakt?anliegen=Kunst">Anfrage zu Kunstwerken</Link>
                </Button>
            </div>
        </div>

        <aside>
          <Card>
            <CardContent className="p-6">
              <h3 className="font-headline text-xl font-semibold mb-4">Aktuelle Ausstellung</h3>
              <div className="relative w-full aspect-square rounded-lg overflow-hidden mb-4">
                <Image 
                  src={artistImage.imageUrl}
                  alt={artistImage.description}
                  fill
                  className="object-cover"
                  data-ai-hint={artistImage.imageHint}
                  placeholder="blur"
                  blurDataURL={artistImage.blurDataURL}
                />
              </div>
              <h4 className="font-bold">Impressionen aus Barcelona</h4>
              <p className="text-sm text-primary mb-2">Fotografie von Timo Lemnitzer</p>
              <p className="text-sm text-muted-foreground">
               Eine visuelle Reise durch die Gassen und das Licht Kataloniens, festgehalten in eindrucksvollen Momentaufnahmen.
              </p>
              <p className="text-xs text-muted-foreground mt-4">Fine-Art-Drucke auf Alu-Dibond.</p>
            </CardContent>
          </Card>
        </aside>
      </div>
    </div>
  );
}
