export type Highlight = {
  id: string;
  title: string;
  teaser: string;
  imageUrl: string;
  imageHint: string;
};

export type Highlights = {
  attractions: Highlight[];
  restaurants: Highlight[];
  shopping: Highlight[];
};

export const mockHighlights: Record<string, Highlights> = {
  paris: {
    attractions: [
      {
        id: "paris-attraction-1",
        title: "Eiffel Tower",
        teaser: "Did you know the Eiffel Tower shrinks by 6 inches in the winter?",
        imageUrl: "https://picsum.photos/seed/eiffel/600/400",
        imageHint: "eiffel tower",
      },
      {
        id: "paris-attraction-2",
        title: "Louvre Museum",
        teaser: "It would take you over 200 days to see every piece of art in the Louvre if you spent 30 seconds on each one.",
        imageUrl: "https://picsum.photos/seed/louvre/600/400",
        imageHint: "louvre museum",
      },
    ],
    restaurants: [
      {
        id: "paris-restaurant-1",
        title: "Le Bouillon Chartier",
        teaser: "Experience traditional French dining in a historic 19th-century hall. A true Parisian classic!",
        imageUrl: "https://picsum.photos/seed/bistro/600/400",
        imageHint: "french bistro",
      },
    ],
    shopping: [
      {
        id: "paris-shopping-1",
        title: "Champs-Élysées",
        teaser: "Stroll down one of the world's most famous avenues, lined with luxury shops and theaters.",
        imageUrl: "https://picsum.photos/seed/paris-shop/600/400",
        imageHint: "shopping street",
      },
    ],
  },
  tokyo: {
    attractions: [
      {
        id: "tokyo-attraction-1",
        title: "Sensō-ji Temple",
        teaser: "Tokyo's oldest temple, offering a glimpse into the city's rich spiritual heritage and vibrant past.",
        imageUrl: "https://picsum.photos/seed/sensoji/600/400",
        imageHint: "japanese temple",
      },
      {
        id: "tokyo-attraction-2",
        title: "Shibuya Crossing",
        teaser: "The world's busiest intersection, a dazzling symbol of modern Tokyo's energy and scale.",
        imageUrl: "https://picsum.photos/seed/shibuya/600/400",
        imageHint: "busy street crossing",
      },
    ],
    restaurants: [
      {
        id: "tokyo-restaurant-1",
        title: "Ichiran Ramen",
        teaser: "Famous for its customizable tonkotsu ramen served in individual focus booths for a unique solo dining experience.",
        imageUrl: "https://picsum.photos/seed/ramen/600/400",
        imageHint: "ramen bowl",
      },
    ],
    shopping: [
      {
        id: "tokyo-shopping-1",
        title: "Ginza District",
        teaser: "Explore one of the most luxurious shopping districts in the world, filled with high-end boutiques and department stores.",
        imageUrl: "https://picsum.photos/seed/ginza/600/400",
        imageHint: "city shopping",
      },
    ],
  },
  "new york": {
    attractions: [
        {
          id: "ny-attraction-1",
          title: "Statue of Liberty",
          teaser: "A gift from France in 1886, this iconic statue is a symbol of freedom and democracy.",
          imageUrl: "https://picsum.photos/seed/liberty/600/400",
          imageHint: "statue liberty",
        },
        {
          id: "ny-attraction-2",
          title: "Central Park",
          teaser: "An urban oasis in the heart of Manhattan, larger than the country of Monaco!",
          imageUrl: "https://picsum.photos/seed/centralpark/600/400",
          imageHint: "park city",
        },
      ],
      restaurants: [
        {
          id: "ny-restaurant-1",
          title: "Katz's Delicatessen",
          teaser: "Serving towering pastrami sandwiches since 1888, a true New York culinary institution.",
          imageUrl: "https://picsum.photos/seed/katz/600/400",
          imageHint: "deli sandwich",
        },
      ],
      shopping: [
        {
          id: "ny-shopping-1",
          title: "Fifth Avenue",
          teaser: "Home to flagship stores of the world's most prestigious brands, making it a premier shopping destination.",
          imageUrl: "https://picsum.photos/seed/fifthave/600/400",
          imageHint: "luxury shopping",
        },
      ],
  }
};
