import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Card, CardContent } from '@/components/ui/card';

export default function KunstPage() {
  const artImage = PlaceHolderImages.find((img) => img.id === 'art');
  const artistImage = { imageUrl: "https://picsum.photos/seed/artist/400/400", description: "Portrait of an artist", imageHint: "artist portrait"};

  return (
    <div className="container py-12 md:py-20">
      <header className="text-center mb-12">
        <h1 className="font-headline text-4xl font-bold md:text-5xl">Kunst im Timorossi</h1>
        <p className="mt-4 max-w-3xl mx-auto text-muted-foreground">
          Ein Fest für den Gaumen und die Augen. Wir sind stolz darauf, eine Plattform für lokale Künstler zu sein.
        </p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        <div className="lg:col-span-2 space-y-6">
          <h2 className="font-headline text-3xl font-semibold">Die Symbiose von Kunst und Kulinarik</h2>
          <p className="text-muted-foreground">
            In unserem Bistro glauben wir, dass ein gutes Essen alle Sinne ansprechen sollte. Deshalb umgeben wir unsere Gäste mit inspirierender Kunst, die eine einzigartige und anregende Atmosphäre schafft. Unsere Wände dienen als lebendige Galerie, in der die Werke von talentierten Künstlern aus der Region und darüber hinaus ausgestellt werden.
          </p>
          {artImage && (
            <div className="relative w-full aspect-video rounded-lg overflow-hidden shadow-lg">
              <Image 
                src={artImage.imageUrl}
                alt={artImage.description}
                fill
                className="object-cover"
                data-ai-hint={artImage.imageHint}
              />
            </div>
          )}
          <p className="text-muted-foreground">
            Die Ausstellungen wechseln regelmäßig, sodass es bei jedem Besuch etwas Neues zu entdecken gibt. Jedes Kunstwerk wird sorgfältig ausgewählt, um die warme und einladende Stimmung unseres Bistros zu ergänzen. Wir laden Sie ein, bei einem Glas Wein oder einem köstlichen Mahl durch unsere kleine Galerie zu schlendern und sich inspirieren zu lassen.
          </p>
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
                />
              </div>
              <h4 className="font-bold">Max Mustermann</h4>
              <p className="text-sm text-primary mb-2">"Farben des Südens"</p>
              <p className="text-sm text-muted-foreground">
                Erleben Sie die lebhaften und sonnendurchfluteten Werke von Max Mustermann, die perfekt mit unserer mediterranen Küche harmonieren.
              </p>
              <p className="text-xs text-muted-foreground mt-4">Ausstellung bis Ende des Monats.</p>
            </CardContent>
          </Card>
        </aside>
      </div>
    </div>
  );
}
