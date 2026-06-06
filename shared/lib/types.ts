export type Book = {
  id: string;
  volumeInfo: {
    title: string;
    authors: string[];
    description: string;
    publishedDate: string;
    categories: string[];
    pageCount: number;
    imageLinks: {
      thumbnail: string;
      small?: string;
      medium?: string;
    };
  };
  dominantColor?: string;
  praise?: { quote: string; attribution: string; role?: string }[];
  authorBio?: string;
  /** From Open Library ratings_average - may be absent for obscure titles. */
  googleRating?: number;
  /** ISO 639-1 language code, e.g. "en". */
  language: string;
  /** Price in USD. From books.price. */
  price: number;
};
