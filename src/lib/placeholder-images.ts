
export type ImagePlaceholder = {
  id: string;
  description: string;
  imageUrl: string;
  imageHint: string;
  blurDataURL: string;
  caption?: string;
};

export const PlaceHolderImages: ImagePlaceholder[] = [
    {
      "id": "hero",
      "description": "A welcoming view of the restaurant's interior",
      "imageUrl": "https://images.unsplash.com/photo-1608020333220-83143920df3c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw5fHxiaXN0cm8lMjBpbnRlcmlvcnxlbnwwfHx8fDE3NjgyMzA1OTR8MA&ixlib=rb-4.1.0&q=80&w=1080",
      "imageHint": "restaurant interior",
      "blurDataURL": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAQAAAACCAYAAAB/8+uLAAAACXBIWXMAAAsTAAALEwEAmpwYAAAAJUlEQVR4nGPYv3//P3O4sDA2sLAwMPz/P2ZgYGD78+cPAwwKAAhawyqgWZtAAAAAAElFTkSuQmCC"
    },
    {
      "id": "culinary-1",
      "description": "A delicious plate of tapas",
      "imageUrl": "https://images.unsplash.com/photo-1614126805335-80140f0107d6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw3fHx0YXBhcyUyMGZvb2R8ZW58MHx8fHwxNzY4MjMwNTk0fDA&ixlib=rb-4.1.0&q=80&w=1080",
      "imageHint": "tapas food",
      "blurDataURL": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAQAAAACCAYAAAB/8+uLAAAACXBIWXMAAAsTAAALEwEAmpwYAAAAJ0lEQVR4nGPAAmV9/fz/fwYGBgYGBpYfPXoUj8O4d+/eL0hG8D8IAMA4FTmPs0uPAAAAAElFTkSuQmCC"
    },
    {
      "id": "culinary-2",
      "description": "A glass of red wine",
      "imageUrl": "https://images.unsplash.com/photo-1553361371-9b22f78e8b1d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxfHxyZWQlMjB3aW5lfGVufDB8fHx8MTc2ODE1MTY2N3ww&ixlib=rb-4.1.0&q=80&w=1080",
      "imageHint": "red wine",
      "blurDataURL": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAIAAAAECAYAAACk7+45AAAACXBIWXMAAAsTAAALEwEAmpwYAAAAIklEQVR4nGOQk5ODgYGB4T/D8B/FeFhYGBgYGN7/PwCvAwbCS5+CgQAAAABJRU5ErkJggg=="
    },
    {
      "id": "culinary-3",
      "description": "A fresh Mediterranean salad",
      "imageUrl": "https://images.unsplash.com/photo-1563046937-1f82e1a115cd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw0fHxtZWRpdGVycmFuZWFuJTIwc2FsYWR8ZW58MHx8fHwxNzY4MjMwNTk0fDA&ixlib=rb-4.1.0&q=80&w=1080",
      "imageHint": "mediterranean salad",
      "blurDataURL": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAQAAAACCAYAAAB/8+uLAAAACXBIWXMAAAsTAAALEwEAmpwYAAAAJ0lEQVR4nGPgZmb+////ZWBgYGBgYGD5//8/g5GZ+f+fjYmJgQoAAGJzD0Gq1K2MAAAAAElFTkSuQmCC"
    },
    {
      "id": "takeaway",
      "description": "Takeaway boxes ready for pickup",
      "imageUrl": "https://images.unsplash.com/photo-1623123096729-26b481292919?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw5fHxmb29kJTIwdGFrZWF3YXl8ZW58MHx8fHwxNzY4MjMwNTk0fDA&ixlib=rb-4.1.0&q=80&w=1080",
      "imageHint": "food takeaway",
      "blurDataURL": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAQAAAACCAYAAAB/8+uLAAAACXBIWXMAAAsTAAALEwEAmpwYAAAAJ0lEQVR4nGPQ0NT8/P//ZGBgYGBgYGBhYWB4//+/kZGR/f///wMAAJYNDWlG/uIAAAAASUVORK5CYII="
    },
    {
      "id": "catering",
      "description": "A beautifully arranged catering buffet",
      "imageUrl": "https://images.unsplash.com/photo-1604169693131-371f68bc8c00?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw1fHxjYXRlcmluZyUyMGJ1ZmZldHxlbnwwfHx8fDE3NjgyMzA1OTR8MA&ixlib=rb-4.1.0&q=80&w=1080",
      "imageHint": "catering buffet",
      "blurDataURL": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAQAAAACCAYAAAB/8+uLAAAACXBIWXMAAAsTAAALEwEAmpwYAAAAKElEQVR4nGPYv3//P+fA+PiZgYGBgYWBgWHy48eP/v//f4YhISFCAgC2ag8K02Kz7gAAAABJRU5ErkJggg=="
    },
    {
      "id": "gallery-1",
      "description": "Guests enjoying their time at the bistro",
      "imageUrl": "https://images.unsplash.com/photo-1592861956120-e524fc739696?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxfHxwZW9wbGUlMjByZXN0YXVyYW50fGVufDB8fHx8MTc2ODIzMDU5NHww&ixlib=rb-4.1.0&q=80&w=1080",
      "imageHint": "people restaurant",
      "blurDataURL": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAQAAAADCAYAAAC09K7GAAAACXBIWXMAAAsTAAALEwEAmpwYAAAAKUlEQVR4nGNQVFRIXl5eUFFRYfD19Z8hKCjIYCjJy2FgYWB4//+/AQD2qA74dM6GAAAAAABJRU5ErkJggg=="
    },
    {
      "id": "gallery-2",
      "description": "Close up of a gourmet dish",
      "imageUrl": "https://images.unsplash.com/photo-1676300185004-c31cf62d3bc8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwyfHxnb3VybWV0JTIwZGlzaHxlbnwwfHx8fDE3NjgyMjMwMzJ8MA&ixlib=rb-4.1.0&q=80&w=1080",
      "imageHint": "gourmet dish",
      "blurDataURL": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAQAAAADCAYAAAC09K7GAAAACXBIWXMAAAsTAAALEwEAmpwYAAAAMElEQVR4nGP4+f//iYmJ/P//P8PCwvyFhYV/srKy/2RkZP6PjIxUVFSUYmBgoAEAxK1L3A8E0QMAAAAASUVORK5CYII="
    },
    {
      "id": "gallery-3",
      "description": "The exterior of the bistro at dusk",
      "imageUrl": "https://images.unsplash.com/photo-1523368749929-6b2bf370dbf8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwzfHxyZXN0YXVyYW50JTIwZXh0ZXJpb3J8ZW58MHx8fHwxNzY4MTM4NjI4fDA&ixlib=rb-4.1.0&q=80&w=1080",
      "imageHint": "restaurant exterior",
      "blurDataURL": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAQAAAADCAYAAAC09K7GAAAACXBIWXMAAAsTAAALEwEAmpwYAAAALUlEQVR4nGNwcHBgYGBIYWBg+P//v4GBgYGNif//DAwMDAy/P/+/MDAwsDoAAFi3D9hL/b/PAAAAAElFTkSuQmCC"
    },
    {
      "id": "gallery-4",
      "description": "A lively event at Timorossi",
      "imageUrl": "https://images.unsplash.com/photo-1764592019571-ea7da62b5b6e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw0fHxyZXN0YXVyYW50JTIwZXZlbnR8ZW58MHx8fHwxNzY4MjMwNTk0fDA&ixlib=rb-4.1.0&q=80&w=1080",
      "imageHint": "restaurant event",
      "blurDataURL": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAQAAAACCAYAAAB/8+uLAAAACXBIWXMAAAsTAAALEwEAmpwYAAAAJUlEQVR4nGPY2Nj4n4GBgeH///8YmJiYmJmZGFgY+P/3799/BgUFAO0qDbAZP/k8AAAAAElFTkSuQmCC"
    },
    {
      "id": "art-1",
      "description": "Abstract art on a wall",
      "imageUrl": "https://images.unsplash.com/photo-1583119912267-cc97c911e416?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxOHx8YXJ0fGVufDB8fHx8MTc2ODM5NjQ3N3ww&ixlib=rb-4.1.0&q=80&w=1080",
      "imageHint": "art wall",
      "blurDataURL": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAIAAAAECAYAAACk7+45AAAACXBIWXMAAAsTAAALEwEAmpwYAAAAIklEQVR4nGPYv3//P2YAAjAx/v//HwMDw/fv36dMmDP8//8fAAPzA0s09N5ZAAAAAElFTkSuQmCC"
    },
    {
      "id": "art-2",
      "description": "Abstract colorful painting",
      "imageUrl": "https://images.unsplash.com/photo-1536924940846-227afb31e2a5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxMnx8YXJ0fGVufDB8fHx8MTc2ODM5NjQ3N3ww&ixlib=rb-4.1.0&q=80&w=1080",
      "imageHint": "art abstract",
      "blurDataURL": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAQAAAACCAYAAAB/8+uLAAAACXBIWXMAAAsTAAALEwEAmpwYAAAAJ0lEQVR4nGPAAmV9/fz/fwYGBgYGBpYfPXoUj8O4d+/eL0hG8D8IAMA4FTmPs0uPAAAAAElFTkSuQmCC"
    },
    {
      "id": "art-3",
      "description": "Modern abstract art piece",
      "imageUrl": "https://images.unsplash.com/photo-1577083552792-a0d461cb1dd6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwyMHx8YXJ0fGVufDB8fHx8MTc2ODM5NjQ3N3ww&ixlib=rb-4.1.0&q=80&w=1080",
      "imageHint": "modern art",
      "blurDataURL": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAQAAAACCAYAAAB/8+uLAAAACXBIWXMAAAsTAAALEwEAmpwYAAAAJUlEQVR4nGPY2Nj4n4GBgeH///8YmJiYmJmZGFgY+P/3799/BgUFAO0qDbAZP/k8AAAAAElFTkSuQmCC"
    }
  ];
