export type Mood =
  | 'Cozy'
  | 'Melancholy'
  | 'Adventurous'
  | 'Cerebral'
  | 'Unsettling'
  | 'Hopeful'
  | 'Romantic'
  | 'Epic'
  | 'Meditative'
  | 'Bleak'
  | 'Whimsical'
  | 'Haunting'

export type Availability = 'in-library' | 'preorder'

export type Book = {
  id: string
  volumeInfo: {
    title: string
    authors: string[]
    description: string
    publishedDate: string
    categories: string[]
    pageCount: number
    imageLinks: {
      thumbnail: string
      small?: string
      medium?: string
    }
  }
  dominantColor?: string
  praise?: { quote: string; attribution: string; role?: string }[]
  authorBio?: string
  /** 0–5, one decimal */
  rating: number
  moods: Mood[]
  /** ISO 639-1 code of the work's original language */
  language: string
  availability: Availability
  /** ISO date (YYYY-MM-DD) the volume entered the library */
  addedAt: string
}

/** The hand-authored part of each book; facet fields below are generated. */
type BookSeed = Omit<Book, 'rating' | 'moods' | 'language' | 'availability' | 'addedAt'>

const coverUrl = (isbn: string) =>
  `https://covers.openlibrary.org/b/isbn/${isbn}-L.jpg`

const SEEDS: BookSeed[] = [
  {
    id: 'book-1',
    dominantColor: '#4a2d1a',
    volumeInfo: {
      title: 'The Name of the Wind',
      authors: ['Patrick Rothfuss'],
      description:
        'Told in Kvothe\'s own voice, this is the tale of the magically gifted young man who grows to be the most notorious wizard his world has ever seen. The intimate narrative of his childhood in a troupe of traveling players, his years spent as a near-feral orphan in a crime-ridden city, his daringly brazen yet successful bid to enter a legendary school of magic, and his life-changing relationship with a capricious, and captivating young woman.',
      publishedDate: '2007-03-27',
      categories: ['Fantasy', 'Fiction'],
      pageCount: 662,
      imageLinks: { thumbnail: coverUrl('9780756404079') },
    },
    praise: [
      {
        quote:
          'I was reminded of Ursula K. Le Guin, and also of Tolkien, in the best possible ways.',
        attribution: 'Ursula K. Le Guin',
        role: 'Author of A Wizard of Earthsea',
      },
      {
        quote:
          'An astonishing work of art. I can only say Rothfuss is brilliant.',
        attribution: 'Terry Brooks',
        role: 'Author of The Sword of Shannara',
      },
    ],
    authorBio:
      'Patrick Rothfuss is an American author of epic fantasy. His debut novel, The Name of the Wind, was published in 2007 and became a New York Times bestseller. He holds a degree in English from the University of Wisconsin–Stevens Point.',
  },
  {
    id: 'book-2',
    dominantColor: '#c47a2e',
    volumeInfo: {
      title: 'Dune',
      authors: ['Frank Herbert'],
      description:
        'Set on the desert planet Arrakis, Dune is the story of the boy Paul Atreides, heir to a noble family tasked with ruling an inhospitable world where the only thing of value is the "spice" melange, a drug capable of extending life and enhancing consciousness. Coveted across the known universe, melange is a prize worth killing for.',
      publishedDate: '1965-08-01',
      categories: ['Science Fiction'],
      pageCount: 412,
      imageLinks: { thumbnail: coverUrl('9780441013593') },
    },
    praise: [
      {
        quote:
          'Compelling, complex, and richly textured — an unforgettable novel.',
        attribution: 'The New York Times',
        role: 'Book Review',
      },
      {
        quote: 'One of the monuments of modern science fiction.',
        attribution: 'Neil Gaiman',
        role: 'Author of American Gods',
      },
    ],
    authorBio:
      'Frank Herbert (1920–1986) was an American science fiction author best known for the Dune series. A former newspaper journalist, he drew on ecology, religion, politics, and philosophy to construct his vast fictional universe.',
  },
  {
    id: 'book-3',
    dominantColor: '#1a3a5c',
    volumeInfo: {
      title: 'Piranesi',
      authors: ['Susanna Clarke'],
      description:
        'Piranesi\'s house is no ordinary building: its rooms are infinite, its corridors endless, its stairways vast. Piranesi keeps meticulous notebooks cataloguing its wonders: statues, tides, clouds, and the other person who lives there — the man Piranesi calls The Other. But carefully kept records begin to reveal disturbing thoughts Piranesi isn\'t able to make sense of.',
      publishedDate: '2020-09-15',
      categories: ['Fantasy', 'Literary Fiction'],
      pageCount: 272,
      imageLinks: { thumbnail: coverUrl('9781635575644') },
    },
    praise: [
      {
        quote: 'Extraordinary, gripping, and utterly unique.',
        attribution: 'The Guardian',
        role: 'Book Review',
      },
      {
        quote: 'A haunting, beautiful meditation on memory, identity, and wonder.',
        attribution: 'N. K. Jemisin',
        role: 'Author of The Fifth Season',
      },
    ],
    authorBio:
      'Susanna Clarke is a British author best known for Jonathan Strange & Mr Norrell and Piranesi. Her debut novel won the Hugo Award and the World Fantasy Award. She lives in Cambridge, England.',
  },
  {
    id: 'book-4',
    volumeInfo: {
      title: 'Middlemarch',
      authors: ['George Eliot'],
      description:
        'Set in the English Midlands between 1829 and 1832, Middlemarch explores the lives of all the inhabitants of a fictional town. The novel\'s many characters and their interlocking stories make it a study of every class of society — from the noble to the working class — and create a unified world full of the moral complexity that characterizes real life.',
      publishedDate: '1871-01-01',
      categories: ['Classic Literature', 'Fiction'],
      pageCount: 904,
      imageLinks: { thumbnail: coverUrl('9780141439549') },
    },
    praise: [
      {
        quote:
          'One of the few English novels written for grown-up people.',
        attribution: 'Virginia Woolf',
        role: 'Author of Mrs Dalloway',
      },
    ],
    authorBio:
      'George Eliot was the pen name of Mary Ann Evans (1819–1880), one of the leading writers of the Victorian era. She used a male pen name to ensure her works were taken seriously in an era when female authors were not considered serious.',
  },
  {
    id: 'book-5',
    dominantColor: '#6b3520',
    volumeInfo: {
      title: 'The Remains of the Day',
      authors: ['Kazuo Ishiguro'],
      description:
        'In the summer of 1956, Stevens, a butler who has dedicated his life to serving a distinguished English household, embarks on a journey through the countryside. As he travels, he contemplates the meaning of dignity and loyalty, and gradually, painfully, comes to see his life with clarity.',
      publishedDate: '1989-05-01',
      categories: ['Literary Fiction'],
      pageCount: 256,
      imageLinks: { thumbnail: coverUrl('9780679731726') },
    },
    praise: [
      {
        quote: 'A beautiful and moving novel — understated, ambiguous, and rich.',
        attribution: 'The Sunday Times',
        role: 'Review',
      },
      {
        quote: 'Perfection. Ishiguro writes prose of extraordinary poise.',
        attribution: 'Salman Rushdie',
        role: 'Author of Midnight\'s Children',
      },
    ],
    authorBio:
      'Kazuo Ishiguro was born in Nagasaki, Japan, and moved to Britain at age five. He is the author of eight novels, including Never Let Me Go and The Buried Giant. He was awarded the Nobel Prize in Literature in 2017.',
  },
  {
    id: 'book-6',
    volumeInfo: {
      title: 'Pachinko',
      authors: ['Min Jin Lee'],
      description:
        'In the early 1900s, teenaged Sunja, the adored daughter of a crippled fisherman, falls for a wealthy stranger and becomes pregnant. Deserted by her lover, she faces ruin until a kind minister offers to marry and save her. So begins a sweeping saga of an exceptional Korean family that will span four generations and eight decades.',
      publishedDate: '2017-02-07',
      categories: ['Historical Fiction', 'Literary Fiction'],
      pageCount: 485,
      imageLinks: { thumbnail: coverUrl('9781455563920') },
    },
    praise: [
      {
        quote: 'Extraordinary. A great American — and Korean — novel.',
        attribution: 'The New York Times Book Review',
        role: 'Review',
      },
    ],
    authorBio:
      'Min Jin Lee is a Korean-American author. Her first novel, Free Food for Millionaires, was published in 2007 and became a national bestseller. She was born in Seoul and raised in New York City.',
  },
  {
    id: 'book-7',
    dominantColor: '#2a4a35',
    volumeInfo: {
      title: 'The Dispossessed',
      authors: ['Ursula K. Le Guin'],
      description:
        'Shevek, a brilliant physicist, decides to take action. He will seek answers, freedom, and truth across the boundary between two planets that have been isolated from one another for one hundred and fifty years. The movement he starts will shock the two worlds.',
      publishedDate: '1974-05-01',
      categories: ['Science Fiction'],
      pageCount: 387,
      imageLinks: { thumbnail: coverUrl('9780061054884') },
    },
    praise: [
      {
        quote: 'A masterwork of the imagination.',
        attribution: 'The New Yorker',
        role: 'Review',
      },
    ],
    authorBio:
      'Ursula K. Le Guin (1929–2018) was one of the most celebrated authors in science fiction and fantasy. Her novels include The Left Hand of Darkness and The Earthsea Cycle. She won six Hugos, five Nebulas, and the National Book Award.',
  },
  {
    id: 'book-8',
    volumeInfo: {
      title: 'Normal People',
      authors: ['Sally Rooney'],
      description:
        'Connell and Marianne grow up in the same small town in rural Ireland. At school, Connell is popular and well-liked, while Marianne is a loner. But when he comes to pick his mother up from her cleaning job at Marianne\'s house, a strange new connection blossoms between them.',
      publishedDate: '2018-08-30',
      categories: ['Literary Fiction', 'Contemporary'],
      pageCount: 266,
      imageLinks: { thumbnail: coverUrl('9780571334650') },
    },
    praise: [
      {
        quote: 'Rooney writes with the authority of a lifetime\'s observation.',
        attribution: 'The Observer',
        role: 'Review',
      },
    ],
    authorBio:
      'Sally Rooney was born in 1991 in County Mayo, Ireland. She is the author of Conversations with Friends and Normal People. She studied English at Trinity College Dublin, where she was auditor of the Literary and Historical Society.',
  },
  {
    id: 'book-9',
    volumeInfo: {
      title: 'The Brothers Karamazov',
      authors: ['Fyodor Dostoevsky'],
      description:
        'The Brothers Karamazov is a passionate philosophical novel set in 19th-century Russia, that enters deeply into the ethical debates of God, free will, and morality. It is the story of a patricide and the investigation that follows.',
      publishedDate: '1880-01-01',
      categories: ['Classic Literature', 'Philosophy'],
      pageCount: 824,
      imageLinks: { thumbnail: coverUrl('9780374528379') },
    },
    praise: [
      {
        quote:
          'The greatest novel ever written. It is simply impossible to say more.',
        attribution: 'Sigmund Freud',
        role: 'Psychoanalyst',
      },
    ],
    authorBio:
      'Fyodor Dostoevsky (1821–1881) is one of the greatest Russian novelists. His works include Crime and Punishment, The Idiot, and The Brothers Karamazov. His novels explore human psychology in the context of the political, social, and spiritual turbulence of 19th-century Russia.',
  },
  {
    id: 'book-10',
    dominantColor: '#1c3550',
    volumeInfo: {
      title: 'Thinking, Fast and Slow',
      authors: ['Daniel Kahneman'],
      description:
        'In the highly anticipated Thinking, Fast and Slow, Kahneman takes us on a groundbreaking tour of the mind and explains the two systems that drive the way we think. System 1 is fast, intuitive, and emotional; System 2 is slower, more deliberative, and more logical.',
      publishedDate: '2011-10-25',
      categories: ['Psychology', 'Non-Fiction'],
      pageCount: 499,
      imageLinks: { thumbnail: coverUrl('9780374533557') },
    },
    praise: [
      {
        quote: 'A lifetime of wisdom. This book will change the way you think about thinking.',
        attribution: 'Nassim Nicholas Taleb',
        role: 'Author of The Black Swan',
      },
    ],
    authorBio:
      'Daniel Kahneman is an Israeli-American psychologist and economist at Princeton University. He was awarded the Nobel Memorial Prize in Economic Sciences in 2002 for his work on the psychology of judgment and decision-making.',
  },
  {
    id: 'book-11',
    volumeInfo: {
      title: 'Blood Meridian',
      authors: ['Cormac McCarthy'],
      description:
        'An epic novel of the violence and depravity that attended America\'s westward expansion, Blood Meridian dramatizes the worldwide plague of violence that threatens to overwhelm us. It is the story of the Kid, a fourteen-year-old runaway who stumbles into a nightmarish historical landscape.',
      publishedDate: '1985-04-28',
      categories: ['Literary Fiction', 'Western'],
      pageCount: 337,
      imageLinks: { thumbnail: coverUrl('9780679728757') },
    },
    praise: [
      {
        quote:
          'The greatest novel in English of the twentieth century. It is a sublime, apocalyptic vision of American history.',
        attribution: 'Harold Bloom',
        role: 'Literary critic',
      },
    ],
    authorBio:
      'Cormac McCarthy (1933–2023) was an American novelist, playwright, and screenwriter. His works include All the Pretty Horses, No Country for Old Men, and The Road, for which he was awarded the Pulitzer Prize for Fiction in 2007.',
  },
  {
    id: 'book-12',
    volumeInfo: {
      title: 'The Alchemist',
      authors: ['Paulo Coelho'],
      description:
        'Paulo Coelho\'s masterpiece tells the mystical story of Santiago, an Andalusian shepherd boy who yearns to travel in search of a worldly treasure. His quest will lead him to riches far different—and far more satisfying—than he ever imagined.',
      publishedDate: '1988-01-01',
      categories: ['Fiction', 'Philosophy'],
      pageCount: 197,
      imageLinks: { thumbnail: coverUrl('9780062315007') },
    },
    praise: [
      {
        quote: 'A magical fable about following your dreams.',
        attribution: 'The Los Angeles Times',
        role: 'Review',
      },
    ],
    authorBio:
      'Paulo Coelho is a Brazilian lyricist and novelist. He is the recipient of numerous international awards and his books have sold more than 300 million copies worldwide in 80 languages.',
  },
  {
    id: 'book-13',
    volumeInfo: {
      title: 'Sapiens: A Brief History of Humankind',
      authors: ['Yuval Noah Harari'],
      description:
        'From a renowned historian comes a groundbreaking narrative of humanity\'s creation and evolution—a #1 international bestseller—that explores the ways in which biology and history have defined us and enhanced our understanding of what it means to be "human."',
      publishedDate: '2011-01-01',
      categories: ['History', 'Non-Fiction', 'Anthropology'],
      pageCount: 443,
      imageLinks: { thumbnail: coverUrl('9780062316110') },
    },
    praise: [
      {
        quote: 'Sweeping, thought-provoking, and absolutely essential reading.',
        attribution: 'Bill Gates',
        role: 'Co-founder of Microsoft',
      },
    ],
    authorBio:
      'Yuval Noah Harari is an Israeli public intellectual, historian, and professor in the Department of History at the Hebrew University of Jerusalem. He is the author of Sapiens, Homo Deus, and 21 Lessons for the 21st Century.',
  },
  {
    id: 'book-14',
    volumeInfo: {
      title: 'Invisible Cities',
      authors: ['Italo Calvino'],
      description:
        'Marco Polo describes to Kublai Khan the many cities he has visited. But are these cities real, or are they dreamlike fantasies? Through playful storytelling, Calvino creates an imaginary universe in which fantasy and reality intermingle.',
      publishedDate: '1972-01-01',
      categories: ['Literary Fiction', 'Fantasy'],
      pageCount: 165,
      imageLinks: { thumbnail: coverUrl('9780156453806') },
    },
    praise: [
      {
        quote: 'A book of crystal and fire, of rare felicity, of fantastic geography.',
        attribution: 'Gore Vidal',
        role: 'Author of Lincoln',
      },
    ],
    authorBio:
      'Italo Calvino (1923–1985) was an Italian journalist and writer of short stories and novels. His best known works include the Our Ancestors trilogy, Cosmicomics, and If on a winter\'s night a traveler.',
  },
  {
    id: 'book-15',
    volumeInfo: {
      title: 'Crime and Punishment',
      authors: ['Fyodor Dostoevsky'],
      description:
        'Raskolnikov, a destitute and desperate former student, wanders through the slums of St. Petersburg and commits a random murder without remorse or regret. He imagines himself to be a great man, a Napoleon: acting for a higher purpose beyond conventional moral law.',
      publishedDate: '1866-01-01',
      categories: ['Classic Literature', 'Psychology'],
      pageCount: 671,
      imageLinks: { thumbnail: coverUrl('9780140449136') },
    },
    praise: [
      {
        quote: 'A powerful study of moral anguish.',
        attribution: 'The Times Literary Supplement',
        role: 'Review',
      },
    ],
    authorBio:
      'Fyodor Dostoevsky (1821–1881) was one of the great masters of Russian literature. His major works explore the full range of human experience—guilt, redemption, suffering, and joy—through complex characters caught in extreme circumstances.',
  },
  {
    id: 'book-16',
    volumeInfo: {
      title: 'A Gentleman in Moscow',
      authors: ['Amor Towles'],
      description:
        'In 1922, Count Alexander Rostov is deemed an unrepentant aristocrat by a Bolshevik tribunal and is sentenced to house arrest in the Metropol, a grand hotel across the street from the Kremlin. Rostov, an indomitable man of erudition and wit, has never worked a day in his life, and must now live in a servant\'s room while some of the most tumultuous decades in Russian history unfold outside the hotel\'s doors.',
      publishedDate: '2016-09-06',
      categories: ['Historical Fiction', 'Literary Fiction'],
      pageCount: 480,
      imageLinks: { thumbnail: coverUrl('9780670026197') },
    },
    praise: [
      {
        quote: 'Wonderfully imagined and beautifully executed.',
        attribution: 'The Wall Street Journal',
        role: 'Review',
      },
      {
        quote: 'An affirmation of life and the human spirit.',
        attribution: 'NPR Books',
        role: 'Review',
      },
    ],
    authorBio:
      'Amor Towles was born and raised in the Boston area. He graduated from Yale College and received an M.A. in English from Stanford University. He has worked as an investment professional in Manhattan since 1992.',
  },
  {
    id: 'book-17',
    volumeInfo: {
      title: 'Giovanni\'s Room',
      authors: ['James Baldwin'],
      description:
        'Set in the 1950s Paris of American expatriates, liaisons, and violence, a young man finds himself caught between his love for a bartender named Giovanni and his need to maintain the image of a "normal" heterosexual life.',
      publishedDate: '1956-01-01',
      categories: ['Literary Fiction', 'Classic Literature'],
      pageCount: 159,
      imageLinks: { thumbnail: coverUrl('9780385334228') },
    },
    praise: [
      {
        quote: 'Exquisitely precise prose. A true modern classic.',
        attribution: 'Colm Tóibín',
        role: 'Author of Brooklyn',
      },
    ],
    authorBio:
      'James Baldwin (1924–1987) was an American novelist, playwright, essayist, poet, and activist. His essays, as collected in Notes of a Native Son, explore in great detail the nuances of interpersonal and social relations between races in the United States.',
  },
  {
    id: 'book-18',
    volumeInfo: {
      title: 'The Hitchhiker\'s Guide to the Galaxy',
      authors: ['Douglas Adams'],
      description:
        'Seconds before the Earth is demolished to make way for a hyperspace bypass, Arthur Dent is plucked off the planet by his friend Ford Prefect, a researcher for the revised edition of The Hitchhiker\'s Guide to the Galaxy who has been posing as an out-of-work actor.',
      publishedDate: '1979-10-12',
      categories: ['Science Fiction', 'Comedy'],
      pageCount: 193,
      imageLinks: { thumbnail: coverUrl('9780345391803') },
    },
    praise: [
      {
        quote: 'Hilariously subversive and utterly endearing.',
        attribution: 'The Guardian',
        role: 'Review',
      },
    ],
    authorBio:
      'Douglas Adams (1952–2001) was an English author, screenwriter, essayist, humorist, satirist, and dramatist. He is best known as the author of the Hitchhiker\'s Guide to the Galaxy series.',
  },
  {
    id: 'book-19',
    volumeInfo: {
      title: 'Beloved',
      authors: ['Toni Morrison'],
      description:
        'Set after the American Civil War, it is inspired by the story of an enslaved African-American woman, Margaret Garner, who escaped slavery in Kentucky late January 1856 by crossing the Ohio River to the free state of Ohio.',
      publishedDate: '1987-09-01',
      categories: ['Literary Fiction', 'Historical Fiction'],
      pageCount: 321,
      imageLinks: { thumbnail: coverUrl('9781400033416') },
    },
    praise: [
      {
        quote: 'This is a book to make us weep for what we are.',
        attribution: 'The Washington Post',
        role: 'Review',
      },
    ],
    authorBio:
      'Toni Morrison (1931–2019) was an American novelist, essayist, editor, teacher, and professor emeritus at Princeton University. She won the Nobel Prize in Literature in 1993 and the Pulitzer Prize in 1988 for Beloved.',
  },
  {
    id: 'book-20',
    volumeInfo: {
      title: 'The Left Hand of Darkness',
      authors: ['Ursula K. Le Guin'],
      description:
        'A lone human ambassador is sent to the icebound planet of Winter, a world without sexual prejudice, where the inhabitants can change their biological gender. His is a perilous journey across the planet\'s frozen tundra, challenged every step of the way by Winter\'s deadly political intrigue.',
      publishedDate: '1969-01-01',
      categories: ['Science Fiction'],
      pageCount: 304,
      imageLinks: { thumbnail: coverUrl('9780441007318') },
    },
    praise: [
      {
        quote: 'A masterpiece, extraordinary and unique.',
        attribution: 'The Times',
        role: 'Review',
      },
    ],
    authorBio:
      'Ursula K. Le Guin (1929–2018) was one of the most celebrated and influential authors in American literature. She won multiple Hugo and Nebula awards and was awarded the National Book Foundation Medal for Distinguished Contribution to American Letters.',
  },
  {
    id: 'book-21',
    volumeInfo: {
      title: 'Never Let Me Go',
      authors: ['Kazuo Ishiguro'],
      description:
        'From the Booker Prize-winning author comes a devastating novel of memory and loss. Kathy, Tommy, and Ruth are students at Hailsham, a progressive school in the beautiful English countryside. But gradually they begin to understand what their lives really hold in store for them.',
      publishedDate: '2005-03-03',
      categories: ['Literary Fiction', 'Science Fiction'],
      pageCount: 288,
      imageLinks: { thumbnail: coverUrl('9781400078776') },
    },
    praise: [
      {
        quote: 'A heartbreaking work of genius.',
        attribution: 'The Sunday Telegraph',
        role: 'Review',
      },
    ],
    authorBio:
      'Kazuo Ishiguro was born in Nagasaki, Japan, and moved to Britain at age five. In 2017, he was awarded the Nobel Prize in Literature, the Swedish Academy citing a writer who "uncovered the abyss beneath our illusory sense of connection with the world."',
  },
  {
    id: 'book-22',
    volumeInfo: {
      title: 'One Hundred Years of Solitude',
      authors: ['Gabriel García Márquez'],
      description:
        'The brilliant, bestselling, landmark novel that tells the story of the Buendía family, and chronicles the irreconcilable conflict between the desire for solitude and the need for love—in comic, tragic, and ultimately transcendent ways.',
      publishedDate: '1967-05-30',
      categories: ['Literary Fiction', 'Magical Realism'],
      pageCount: 417,
      imageLinks: { thumbnail: coverUrl('9780060883287') },
    },
    praise: [
      {
        quote: 'He is the greatest writer in any language since William Faulkner.',
        attribution: 'William Kennedy',
        role: 'Author of Ironweed',
      },
    ],
    authorBio:
      'Gabriel García Márquez (1927–2014) was a Colombian novelist, short-story writer, screenwriter, and journalist, known affectionately as Gabo or Gabito. He won the Nobel Prize in Literature in 1982.',
  },
  {
    id: 'book-23',
    volumeInfo: {
      title: 'The Count of Monte Cristo',
      authors: ['Alexandre Dumas'],
      description:
        'Young Edmond Dantès is a natural leader—handsome, broadly talented, happy in love, and on the verge of becoming the captain of his own ship. Then enemies conspire against him with a false accusation of Bonapartist treason, and everything is stripped from him.',
      publishedDate: '1844-01-01',
      categories: ['Classic Literature', 'Adventure'],
      pageCount: 1276,
      imageLinks: { thumbnail: coverUrl('9780140449266') },
    },
    praise: [
      {
        quote: 'A thrilling adventure. A great story, greatly told.',
        attribution: 'Graham Greene',
        role: 'Author of The Third Man',
      },
    ],
    authorBio:
      'Alexandre Dumas (1802–1870) was a French writer whose works have been translated into many languages and inspired many adaptations for theater, film, and television. He is best remembered for the historical novels The Three Musketeers and The Count of Monte Cristo.',
  },
  {
    id: 'book-24',
    volumeInfo: {
      title: 'Educated',
      authors: ['Tara Westover'],
      description:
        'An educated woman looks back on her childhood in rural Idaho with survivalist Mormon parents who were deeply suspicious of the government. A memoir about the struggle for self-invention — about the tension between loyalty to one\'s family and the process of learning to think for oneself.',
      publishedDate: '2018-02-20',
      categories: ['Memoir', 'Non-Fiction'],
      pageCount: 352,
      imageLinks: { thumbnail: coverUrl('9780399590504') },
    },
    praise: [
      {
        quote: 'Tara Westover has written a remarkable memoir. It is an act of great courage and love.',
        attribution: 'The Financial Times',
        role: 'Review',
      },
    ],
    authorBio:
      'Tara Westover was born in Idaho in 1986. She received her Ph.D. in intellectual history from Cambridge University in 2014. Educated, her first book, was a #1 New York Times bestseller and has been published in over 40 countries.',
  },
  {
    id: 'book-25',
    volumeInfo: {
      title: 'Flowers for Algernon',
      authors: ['Daniel Keyes'],
      description:
        'Charlie Gordon, IQ 68, is a floor sweeper and the gentle butt of his coworkers\' jokes. Then an experiment that has worked on a lab mouse named Algernon makes Charlie the first human test subject for a medical procedure to triple his intelligence.',
      publishedDate: '1966-01-01',
      categories: ['Science Fiction', 'Literary Fiction'],
      pageCount: 311,
      imageLinks: { thumbnail: coverUrl('9780156030083') },
    },
    praise: [
      {
        quote: 'A rare science fiction gem. Moving and thought-provoking in equal measure.',
        attribution: 'The New York Times',
        role: 'Book Review',
      },
    ],
    authorBio:
      'Daniel Keyes (1927–2014) was an American author. His best-known work, Flowers for Algernon, won the Hugo Award in 1960 in its short story form and the Nebula Award in 1966 as a novel.',
  },
  {
    id: 'book-26',
    volumeInfo: {
      title: 'Stoner',
      authors: ['John Williams'],
      description:
        'William Stoner enters the University of Missouri at nineteen to study agriculture. Somewhere in the middle of an introductory literature course, he discovers he has a passion for English literature, and his life is changed. But the kind of life he has — ordinary, uneventful — is what makes Stoner a great novel.',
      publishedDate: '1965-01-01',
      categories: ['Literary Fiction'],
      pageCount: 278,
      imageLinks: { thumbnail: coverUrl('9781590171998') },
    },
    praise: [
      {
        quote: 'A perfect novel — spare, beautiful, and devastating.',
        attribution: 'Ian McEwan',
        role: 'Author of Atonement',
      },
    ],
    authorBio:
      'John Williams (1922–1994) was an American novelist, editor, and professor. Though largely ignored for much of his life, Williams was rediscovered in the 2000s and is now considered one of the great American writers of the 20th century.',
  },
  {
    id: 'book-27',
    volumeInfo: {
      title: 'The Overstory',
      authors: ['Richard Powers'],
      description:
        'Nine Americans — a seeds and nuts farmer, a Vietnam vet, an electrical engineer, a psychologist, a writer, a lawyer, an activist, a student, and a corporate raider — are summoned together by a revelation: trees are not background. They are protagonists.',
      publishedDate: '2018-04-03',
      categories: ['Literary Fiction', 'Environmental'],
      pageCount: 502,
      imageLinks: { thumbnail: coverUrl('9780393356687') },
    },
    praise: [
      {
        quote: 'This is the great American novel I\'ve been waiting for my whole life.',
        attribution: 'Ann Patchett',
        role: 'Author of Bel Canto',
      },
    ],
    authorBio:
      'Richard Powers is an American novelist. He won the National Book Award in 2006 for The Echo Maker and the Pulitzer Prize for Fiction in 2019 for The Overstory. He is a professor at the University of Tennessee.',
  },
  {
    id: 'book-28',
    volumeInfo: {
      title: 'The Master and Margarita',
      authors: ['Mikhail Bulgakov'],
      description:
        'One hot spring, the Devil arrives in Moscow, accompanied by a retinue that includes a beautiful naked witch and an enormous talking black cat with a penchant for chess and vodka. He immediately begins to create havoc in a city that, officially, does not believe in him.',
      publishedDate: '1967-01-01',
      categories: ['Classic Literature', 'Magical Realism'],
      pageCount: 384,
      imageLinks: { thumbnail: coverUrl('9780143108276') },
    },
    praise: [
      {
        quote: 'The most extraordinary satire ever written. An enduring masterpiece.',
        attribution: 'The Independent',
        role: 'Review',
      },
    ],
    authorBio:
      'Mikhail Bulgakov (1891–1940) was a Russian writer, physician, and playwright. He was born in Kiev, Ukraine. The Master and Margarita, written in secret during Stalin\'s terror, was published 27 years after his death.',
  },
  {
    id: 'book-29',
    volumeInfo: {
      title: 'Circe',
      authors: ['Madeline Miller'],
      description:
        'In the house of Helios, god of the sun and mightiest of the Titans, a daughter is born. But Circe is a strange child—neither powerful like her father, nor gifted like her mother. She is only a witch, with the power to transform rivals into monsters and see the world as it truly is.',
      publishedDate: '2018-04-10',
      categories: ['Fantasy', 'Mythology', 'Historical Fiction'],
      pageCount: 393,
      imageLinks: { thumbnail: coverUrl('9780316388689') },
    },
    praise: [
      {
        quote: 'Absorbing, beautiful, and necessary. A wonder.',
        attribution: 'Neil Gaiman',
        role: 'Author of American Gods',
      },
    ],
    authorBio:
      'Madeline Miller was born in Boston and grew up in New York and Philadelphia. She is the author of the international bestsellers The Song of Achilles and Circe. She received her B.A. and M.A. from Brown University.',
  },
  {
    id: 'book-30',
    volumeInfo: {
      title: 'In Cold Blood',
      authors: ['Truman Capote'],
      description:
        'In 1959, in the small town of Holcomb, Kansas, four members of the Clutter family were savagely murdered by blasts from a shotgun held a few inches from their faces. In Cold Blood is the true account of the murders and the six-year investigation that led to the arrest, trial, and execution of the killers.',
      publishedDate: '1966-01-17',
      categories: ['True Crime', 'Non-Fiction'],
      pageCount: 343,
      imageLinks: { thumbnail: coverUrl('9780375507250') },
    },
    praise: [
      {
        quote: 'A masterpiece. Capote invented the nonfiction novel.',
        attribution: 'The New Yorker',
        role: 'Review',
      },
    ],
    authorBio:
      'Truman Capote (1924–1984) was an American novelist, short story writer, screenwriter, playwright, and actor. He is best known for his novella Breakfast at Tiffany\'s and the true crime novel In Cold Blood.',
  },
  {
    id: 'book-31',
    volumeInfo: {
      title: 'Tomorrow, and Tomorrow, and Tomorrow',
      authors: ['Gabrielle Zevin'],
      description:
        'In this exhilarating novel, two friends—often in love, but never lovers—come together as creative partners in the world of video game design. Their friendship and collaborations span thirty years and three coasts, as the economy, industry, and culture of video games change dramatically.',
      publishedDate: '2022-07-05',
      categories: ['Literary Fiction', 'Contemporary'],
      pageCount: 401,
      imageLinks: { thumbnail: coverUrl('9780593321201') },
    },
    praise: [
      {
        quote: 'One of the most beautiful books I have read in years.',
        attribution: 'Hanya Yanagihara',
        role: 'Author of A Little Life',
      },
    ],
    authorBio:
      'Gabrielle Zevin is the author of eleven novels, including the international bestseller The Storied Life of A.J. Fikry and Tomorrow, and Tomorrow, and Tomorrow, a New York Times bestseller and Pulitzer Prize finalist.',
  },
  {
    id: 'book-32',
    volumeInfo: {
      title: 'The Road',
      authors: ['Cormac McCarthy'],
      description:
        'A father and his son walk alone through burned America. Nothing moves in the ravaged landscape save the ash on the wind. It is cold enough to crack stones, and when the snow falls it is gray. The sky is dark. Their destination is the coast, although they don\'t know what, if anything, awaits them there.',
      publishedDate: '2006-09-26',
      categories: ['Literary Fiction', 'Post-Apocalyptic'],
      pageCount: 287,
      imageLinks: { thumbnail: coverUrl('9780307387899') },
    },
    praise: [
      {
        quote: 'Devastating, harrowing, and yet profoundly beautiful.',
        attribution: 'The Times',
        role: 'Review',
      },
    ],
    authorBio:
      'Cormac McCarthy (1933–2023) wrote a dozen novels spanning Westerns, post-apocalyptic fiction, and Southern Gothic. He won the Pulitzer Prize in 2007 for The Road and the National Book Award in 1992 for All the Pretty Horses.',
  },
  {
    id: 'book-33',
    volumeInfo: {
      title: 'Meditations',
      authors: ['Marcus Aurelius'],
      description:
        'Written as a series of notes to himself, Meditations is an astonishingly modern-sounding work about Stoic philosophy. The 2nd century Roman emperor\'s timeless reflections on duty, resilience, and finding meaning in a chaotic world have influenced thinkers from Renaissance scholars to modern leaders.',
      publishedDate: '180-01-01',
      categories: ['Philosophy', 'Non-Fiction', 'Classic'],
      pageCount: 254,
      imageLinks: { thumbnail: coverUrl('9780812968255') },
    },
    praise: [
      {
        quote: 'Perhaps the most influential book ever written by a head of state.',
        attribution: 'The Boston Globe',
        role: 'Review',
      },
    ],
  },
  {
    id: 'book-34',
    volumeInfo: {
      title: 'The Picture of Dorian Gray',
      authors: ['Oscar Wilde'],
      description:
        'The tale of beautiful, impressionable Dorian Gray and his moral degeneration. When a portrait of Dorian is painted, he makes a Faustian wish that the portrait age in his stead, and the picture becomes a hideous record of his sins.',
      publishedDate: '1890-07-01',
      categories: ['Classic Literature', 'Gothic'],
      pageCount: 254,
      imageLinks: { thumbnail: coverUrl('9780141442464') },
    },
    praise: [
      {
        quote: 'One of the most dangerous books ever written. I cannot put it down.',
        attribution: 'Anonymous',
        role: 'Early reviewer, 1890',
      },
    ],
    authorBio:
      'Oscar Wilde (1854–1900) was an Irish poet and playwright. After writing in different forms throughout the 1880s, he became one of London\'s most popular playwrights in the early 1890s. He is remembered for his epigrams, his novel The Picture of Dorian Gray, and his plays.',
  },
  {
    id: 'book-35',
    volumeInfo: {
      title: 'East of Eden',
      authors: ['John Steinbeck'],
      description:
        'A masterpiece of Steinbeck\'s later years, East of Eden is a sprawling novel of two families whose destinies are linked to the fertile valleys and stark mountains of California. At the center of the novel is the timeless conflict between good and evil.',
      publishedDate: '1952-09-19',
      categories: ['Classic Literature', 'Literary Fiction'],
      pageCount: 601,
      imageLinks: { thumbnail: coverUrl('9780142004235') },
    },
    praise: [
      {
        quote: 'The greatest novel of the 20th century.',
        attribution: 'Alexander Theroux',
        role: 'Author of Laura Warholic',
      },
    ],
    authorBio:
      'John Steinbeck (1902–1968) was an American author. He wrote the Pulitzer Prize-winning novel The Grapes of Wrath and Of Mice and Men. He was awarded the Nobel Prize in Literature in 1962.',
  },
  {
    id: 'book-36',
    volumeInfo: {
      title: 'The Bell Jar',
      authors: ['Sylvia Plath'],
      description:
        'Sylvia Plath\'s only novel, The Bell Jar chronicles the crack-up of Esther Greenwood: bright, ambitious, as a scholarship girl suddenly given a chance to realize her dream of becoming a writer. But something is happening to Esther and she can no longer escape the long stifling glassbell jar that descends over her life.',
      publishedDate: '1963-01-14',
      categories: ['Literary Fiction', 'Autobiographical'],
      pageCount: 294,
      imageLinks: { thumbnail: coverUrl('9780060837020') },
    },
    praise: [
      {
        quote: 'A brilliant, disturbing, and profoundly honest novel.',
        attribution: 'The Observer',
        role: 'Review',
      },
    ],
    authorBio:
      'Sylvia Plath (1932–1963) was an American poet, novelist, and short story writer. She is credited with advancing the genre of confessional poetry and is best known for The Bell Jar.',
  },
  {
    id: 'book-37',
    volumeInfo: {
      title: 'Klara and the Sun',
      authors: ['Kazuo Ishiguro'],
      description:
        'Klara is an Artificial Friend with outstanding observational qualities, who, from her place in the store, watches carefully the behavior of those who come in to browse, and of those who pass in the street outside. She has a particular interest in the children and their parents.',
      publishedDate: '2021-03-02',
      categories: ['Literary Fiction', 'Science Fiction'],
      pageCount: 303,
      imageLinks: { thumbnail: coverUrl('9780593311295') },
    },
    praise: [
      {
        quote: 'A profound meditation on love, consciousness, and the human heart.',
        attribution: 'The New York Times',
        role: 'Book Review',
      },
    ],
    authorBio:
      'Kazuo Ishiguro was born in Nagasaki, Japan, in 1954. His family moved to England in 1960. He received his B.A. in English and Philosophy from the University of Kent and his M.A. in Creative Writing from the University of East Anglia.',
  },
  {
    id: 'book-38',
    volumeInfo: {
      title: 'Moby-Dick',
      authors: ['Herman Melville'],
      description:
        'First published in 1851, Melville\'s masterpiece is, in Elizabeth Hardwick\'s words, "the greatest novel in American literature." The story of Captain Ahab\'s obsessive quest to kill the white whale that maimed him is both a profound inquiry into character, fate, and madness and a richly detailed nautical adventure.',
      publishedDate: '1851-10-18',
      categories: ['Classic Literature', 'Adventure'],
      pageCount: 752,
      imageLinks: { thumbnail: coverUrl('9780142437247') },
    },
    praise: [
      {
        quote: 'A book of extraordinary power and vision. An authentic American epic.',
        attribution: 'The Atlantic',
        role: 'Review',
      },
    ],
    authorBio:
      'Herman Melville (1819–1891) was an American novelist, short story writer, and poet. His experience on whaling ships in the South Pacific informed his greatest novel, Moby-Dick, though the book was poorly received in his lifetime.',
  },
  {
    id: 'book-39',
    volumeInfo: {
      title: 'The Stranger',
      authors: ['Albert Camus'],
      description:
        'The Stranger is a 1942 novel by French author Albert Camus. Its theme and outlook are often cited as exemplifying Camus\'s philosophy of the absurd and existentialism, though Camus personally rejected the latter label.',
      publishedDate: '1942-05-01',
      categories: ['Classic Literature', 'Philosophy'],
      pageCount: 159,
      imageLinks: { thumbnail: coverUrl('9780679720201') },
    },
    praise: [
      {
        quote: 'One of the most precise and concentrated works of literature of our time.',
        attribution: 'Jean-Paul Sartre',
        role: 'Philosopher and author',
      },
    ],
    authorBio:
      'Albert Camus (1913–1960) was a French philosopher, author, and journalist. His views contributed to the rise of the philosophy known as absurdism. He wrote The Stranger, The Plague, and The Myth of Sisyphus. He won the Nobel Prize in Literature in 1957.',
  },
  {
    id: 'book-40',
    volumeInfo: {
      title: 'The House of the Spirits',
      authors: ['Isabel Allende'],
      description:
        'Isabel Allende\'s celebrated first novel traces the lives of the Trueba family over three generations. Starting with the great paterfamilias Esteban Trueba, a passionate and tyrannical man, the novel follows his descendants through a century of Chile\'s turbulent history.',
      publishedDate: '1982-01-01',
      categories: ['Magical Realism', 'Historical Fiction'],
      pageCount: 433,
      imageLinks: { thumbnail: coverUrl('9781501117015') },
    },
    praise: [
      {
        quote: 'A masterpiece of passion and imagination.',
        attribution: 'The New York Times',
        role: 'Book Review',
      },
    ],
    authorBio:
      'Isabel Allende is the world\'s most widely read Spanish-language author. Born in Peru and raised in Chile, she has written over twenty books and has been awarded multiple international awards, including the Presidential Medal of Freedom.',
  },
  {
    id: 'book-41',
    volumeInfo: {
      title: 'The Secret History',
      authors: ['Donna Tartt'],
      description:
        'A young man from California arrives at a small, elite Vermont college and is drawn into the orbit of five eccentric classics students. Under the influence of an enigmatic teacher, they study ancient Greek, but when their intellectual obsessions lead to a terrible crime, the narrator must reckon with what they\'ve done.',
      publishedDate: '1992-09-01',
      categories: ['Literary Fiction', 'Mystery'],
      pageCount: 559,
      imageLinks: { thumbnail: coverUrl('9781400031702') },
    },
    praise: [
      {
        quote: 'Brilliantly written, deeply disturbing, and utterly impossible to put down.',
        attribution: 'The Washington Post',
        role: 'Review',
      },
    ],
    authorBio:
      'Donna Tartt is an American author. She is the author of three novels: The Secret History, The Little Friend, and The Goldfinch, which won the 2014 Pulitzer Prize for Fiction. She was born in Greenwood, Mississippi.',
  },
  {
    id: 'book-42',
    volumeInfo: {
      title: 'Siddhartha',
      authors: ['Hermann Hesse'],
      description:
        'Siddhartha is a 1922 novel by Hermann Hesse that deals with the spiritual journey of self-discovery of a man named Siddhartha during the time of the Gautama Buddha. The book was heavily influenced by the philosophy of Indian religions.',
      publishedDate: '1922-01-01',
      categories: ['Philosophy', 'Fiction'],
      pageCount: 152,
      imageLinks: { thumbnail: coverUrl('9780553208849') },
    },
    praise: [
      {
        quote: 'Timeless, luminous, and essential. A book that changes you.',
        attribution: 'Henry Miller',
        role: 'Author of Tropic of Cancer',
      },
    ],
    authorBio:
      'Hermann Hesse (1877–1962) was a German-Swiss poet, novelist, and painter. His best-known works include Demian, Steppenwolf, and Siddhartha. In 1946, he received the Nobel Prize in Literature.',
  },
  {
    id: 'book-43',
    volumeInfo: {
      title: 'The Sympathizer',
      authors: ['Viet Thanh Nguyen'],
      description:
        'It is April 1975, and Saigon is in chaos. At his villa, a general of the South Vietnamese army is drinking whiskey and, with the help of his trusted captain, drawing up a list of those who will be given passage aboard the last flights out of the country.',
      publishedDate: '2015-04-02',
      categories: ['Literary Fiction', 'Historical Fiction'],
      pageCount: 371,
      imageLinks: { thumbnail: coverUrl('9780802123459') },
    },
    praise: [
      {
        quote: 'A landmark novel. Nguyen has written the Vietnam War to end all Vietnam War novels.',
        attribution: 'The New York Times',
        role: 'Book Review',
      },
    ],
    authorBio:
      'Viet Thanh Nguyen is a Pulitzer Prize-winning author, university professor, and public intellectual. He was born in Vietnam and grew up in the United States. His debut novel, The Sympathizer, won the Pulitzer Prize for Fiction in 2016.',
  },
  {
    id: 'book-44',
    volumeInfo: {
      title: 'Frankenstein',
      authors: ['Mary Shelley'],
      description:
        'Mary Shelley wrote this novel when she was just eighteen years old. The result was a masterpiece of gothic horror in which scientist Victor Frankenstein becomes obsessed with the secret of giving life to matter, and creates a creature who will haunt him forever.',
      publishedDate: '1818-01-01',
      categories: ['Classic Literature', 'Gothic Horror', 'Science Fiction'],
      pageCount: 280,
      imageLinks: { thumbnail: coverUrl('9780143105534') },
    },
    praise: [
      {
        quote: 'A classic work of science fiction that remains terrifyingly relevant.',
        attribution: 'Brian Aldiss',
        role: 'Author of Billion Year Spree',
      },
    ],
    authorBio:
      'Mary Shelley (1797–1851) was an English novelist who wrote the Gothic novel Frankenstein: or, The Modern Prometheus, published in 1818. She also edited and promoted the works of her husband, the Romantic poet and philosopher Percy Bysshe Shelley.',
  },
  {
    id: 'book-45',
    volumeInfo: {
      title: 'Kindred',
      authors: ['Octavia E. Butler'],
      description:
        'Dana, a modern Black woman, is celebrating her 26th birthday with her new husband when she is suddenly snatched from her home in California and transported to the antebellum South. Rufus, the white son of a plantation owner, is drowning, and Dana has been summoned to save him.',
      publishedDate: '1979-01-01',
      categories: ['Science Fiction', 'Historical Fiction'],
      pageCount: 287,
      imageLinks: { thumbnail: coverUrl('9780807083697') },
    },
    praise: [
      {
        quote: 'A visionary work. Butler illuminates the horror of slavery with searing clarity.',
        attribution: 'The New York Times',
        role: 'Book Review',
      },
    ],
    authorBio:
      'Octavia E. Butler (1947–2006) was an American science fiction author known for her books that combined social commentary with elements of science fiction. She became the first science fiction writer to receive the MacArthur Fellowship in 1995.',
  },
  {
    id: 'book-46',
    volumeInfo: {
      title: 'White Noise',
      authors: ['Don DeLillo'],
      description:
        'Jack Gladney, a professor of Hitler Studies, lives with his wife and his various children in a small American college town. Their lives are disrupted when an "Airborne Toxic Event" forces them to evacuate, bringing Jack face to face with his own terror of death.',
      publishedDate: '1985-01-01',
      categories: ['Literary Fiction', 'Postmodern'],
      pageCount: 326,
      imageLinks: { thumbnail: coverUrl('9780140283303') },
    },
    praise: [
      {
        quote: 'One of the wittiest, most alarming, and most accurate novels about America today.',
        attribution: 'The New Republic',
        role: 'Review',
      },
    ],
    authorBio:
      'Don DeLillo is an American novelist, playwright, and essayist. He has written fifteen novels, including White Noise, Libra, and Underworld. He is the recipient of the National Book Award, the PEN/Faulkner Award, and the Jerusalem Prize.',
  },
  {
    id: 'book-47',
    volumeInfo: {
      title: 'The Name of the Rose',
      authors: ['Umberto Eco'],
      description:
        'In 1327, Brother William of Baskerville arrives at a wealthy Italian abbey to attend a theological disputation, only to find the community shaken by a series of bizarre deaths. As the bodies accumulate, William turns detective, navigating a labyrinthine library, forbidden books, and the deadly politics of the medieval Church.',
      publishedDate: '1980-01-01',
      categories: ['Mystery', 'Historical Fiction'],
      pageCount: 536,
      imageLinks: { thumbnail: coverUrl('9780156001311') },
    },
    praise: [
      {
        quote: 'A brilliantly conceived murder mystery and a profound meditation on meaning itself.',
        attribution: 'The New York Times',
        role: 'Book Review',
      },
    ],
    authorBio:
      'Umberto Eco (1932–2016) was an Italian medievalist, semiotician, and novelist. His debut novel, The Name of the Rose, became an international bestseller. He was professor of semiotics at the University of Bologna.',
  },
  {
    id: 'book-48',
    volumeInfo: {
      title: 'The Waves',
      authors: ['Virginia Woolf'],
      description:
        'Six characters—Bernard, Susan, Rhoda, Neville, Jinny, and Louis—narrate their lives from childhood to old age in a series of dramatic monologues, interspersed with lyrical interludes that describe a seaside scene from dawn to dusk.',
      publishedDate: '1931-10-08',
      categories: ['Classic Literature', 'Literary Fiction'],
      pageCount: 297,
      imageLinks: { thumbnail: coverUrl('9780156949606') },
    },
    praise: [
      {
        quote: 'The most difficult and most profound of all her novels.',
        attribution: 'E. M. Forster',
        role: 'Author of A Passage to India',
      },
    ],
    authorBio:
      'Virginia Woolf (1882–1941) was an English writer considered one of the most important modernist 20th-century authors. Her works include Mrs Dalloway, To the Lighthouse, Orlando, and The Waves.',
  },
  {
    id: 'book-49',
    volumeInfo: {
      title: 'Foundation',
      authors: ['Isaac Asimov'],
      description:
        'For twelve thousand years the Galactic Empire has ruled supreme. Now it is dying. But only Hari Seldon, creator of the revolutionary science of psychohistory, can see into the future—to a dark age of ignorance, barbarism, and warfare that will last thirty thousand years.',
      publishedDate: '1951-01-01',
      categories: ['Science Fiction'],
      pageCount: 255,
      imageLinks: { thumbnail: coverUrl('9780553293357') },
    },
    praise: [
      {
        quote: 'Sheer storytelling mastery. This is why science fiction matters.',
        attribution: 'The Guardian',
        role: 'Review',
      },
    ],
    authorBio:
      'Isaac Asimov (1920–1992) was an American author and professor of biochemistry at Boston University. He was one of the most prolific writers of all time, having written or edited more than 500 books and an estimated 90,000 letters and postcards.',
  },
  {
    id: 'book-50',
    volumeInfo: {
      title: 'Pedro Páramo',
      authors: ['Juan Rulfo'],
      description:
        'A young man named Juan Preciado travels to the village of Comala in search of his father, Pedro Páramo. When he arrives, the village is deserted, inhabited only by ghosts and whispers. One of the great works of world literature, Pedro Páramo has influenced writers from Carlos Fuentes to Toni Morrison.',
      publishedDate: '1955-03-19',
      categories: ['Literary Fiction', 'Magical Realism'],
      pageCount: 124,
      imageLinks: { thumbnail: coverUrl('9780802133908') },
    },
    praise: [
      {
        quote: 'A masterpiece. I read it in one sitting, put it down, and immediately read it again.',
        attribution: 'Gabriel García Márquez',
        role: 'Author of One Hundred Years of Solitude',
      },
    ],
    authorBio:
      'Juan Rulfo (1917–1986) was a Mexican writer and photographer. He was one of the most important writers of Latin American literature. He completed only two books of fiction: the short story collection El Llano en llamas and the novella Pedro Páramo.',
  },
  {
    id: 'book-51',
    volumeInfo: {
      title: 'The Shadow of the Wind',
      authors: ['Carlos Ruiz Zafón'],
      description:
        'Barcelona, 1945. A city still living in the shadow of the Spanish Civil War, and there is a boy named Daniel Sempere who is taken to a secret place called the Cemetery of Forgotten Books, where he is allowed to adopt one book. The book he chooses is The Shadow of the Wind, by Julián Carax.',
      publishedDate: '2001-04-01',
      categories: ['Mystery', 'Historical Fiction', 'Gothic'],
      pageCount: 487,
      imageLinks: { thumbnail: coverUrl('9780143034902') },
    },
    praise: [
      {
        quote: 'A magnificent, shivering ghost story of a novel.',
        attribution: 'The Sunday Times',
        role: 'Review',
      },
    ],
    authorBio:
      'Carlos Ruiz Zafón (1964–2020) was a Spanish novelist. His novel The Shadow of the Wind sold over 15 million copies worldwide and was translated into more than 40 languages. He lived and worked in Los Angeles for many years.',
  },
  {
    id: 'book-52',
    volumeInfo: {
      title: 'To the Lighthouse',
      authors: ['Virginia Woolf'],
      description:
        'Virginia Woolf\'s most personal and poetic novel, To the Lighthouse is a masterwork of 20th century modernism. Mrs Ramsay\'s promise to take her son to the lighthouse is interrupted by the chaos of the First World War, and by life itself.',
      publishedDate: '1927-05-05',
      categories: ['Classic Literature', 'Modernism'],
      pageCount: 241,
      imageLinks: { thumbnail: coverUrl('9780156907392') },
    },
    praise: [
      {
        quote: 'The greatest novel of the 20th century.',
        attribution: 'The Guardian',
        role: 'Best books poll',
      },
    ],
    authorBio:
      'Virginia Woolf (1882–1941) was a central figure in the Bloomsbury Group. Her innovative narrative techniques and her explorations of psychological depth changed the art of the novel.',
  },
  {
    id: 'book-53',
    volumeInfo: {
      title: 'A Little Life',
      authors: ['Hanya Yanagihara'],
      description:
        'Four college classmates — brilliant, enigmatic Jude and his friends Willem, JB, and Malcolm — struggle in the wake of a catastrophic childhood event. As decades pass, Jude\'s friends band to protect him from a complex that seems to have no bottom.',
      publishedDate: '2015-03-10',
      categories: ['Literary Fiction'],
      pageCount: 720,
      imageLinks: { thumbnail: coverUrl('9780385539258') },
    },
    praise: [
      {
        quote: 'A novel of heartbreaking ambition. Yanagihara has written something extraordinary.',
        attribution: 'The New Yorker',
        role: 'Review',
      },
    ],
    authorBio:
      'Hanya Yanagihara is an American author and the editor in chief of T: The New York Times Style Magazine. She was born in Los Angeles and grew up in Hawaii, Texas, and other states. A Little Life is her second novel.',
  },
  {
    id: 'book-54',
    volumeInfo: {
      title: 'The Three-Body Problem',
      authors: ['Liu Cixin'],
      description:
        'Set against the backdrop of China\'s Cultural Revolution, a secret military project sends signals into space to establish contact with aliens. An alien civilization on the brink of destruction captures the signal and plans to invade Earth. Meanwhile, on Earth, different camps start forming, planning to either welcome the superior beings and help them take over a world seen as corrupt, or to fight against the invasion.',
      publishedDate: '2008-05-01',
      categories: ['Science Fiction'],
      pageCount: 400,
      imageLinks: { thumbnail: coverUrl('9780765382030') },
    },
    praise: [
      {
        quote: 'Brimming with daring ideas. A triumph of the imagination.',
        attribution: 'Barack Obama',
        role: '44th President of the United States',
      },
    ],
    authorBio:
      'Liu Cixin is a Chinese science fiction writer and a nine-time winner of the Galaxy Award (the most prestigious Chinese science fiction award) and a Hugo Award winner. His science fiction series Remembrance of Earth\'s Past is the highest-selling Asian science fiction series in history.',
  },
  {
    id: 'book-55',
    volumeInfo: {
      title: 'My Brilliant Friend',
      authors: ['Elena Ferrante'],
      description:
        'Set in a poor but vibrant neighborhood on the outskirts of 1950s Naples, My Brilliant Friend traces the lifelong friendship and rivalry of two girls, Elena and Lila. It is a story of love, loyalty, and ferocious ambition — the first in a quartet that follows them across six tumultuous decades.',
      publishedDate: '2011-01-01',
      categories: ['Literary Fiction', 'Historical Fiction'],
      pageCount: 331,
      imageLinks: { thumbnail: coverUrl('9781609450786') },
    },
    praise: [
      {
        quote: 'Ferrante writes with a ferocious, intimate intensity unlike anyone else.',
        attribution: 'The Guardian',
        role: 'Review',
      },
    ],
    authorBio:
      'Elena Ferrante is the pseudonymous Italian author of the Neapolitan Novels. Her true identity remains unknown. Her books have been translated into more than forty languages and have sold millions of copies worldwide.',
  },
  {
    id: 'book-56',
    volumeInfo: {
      title: 'On Earth We\'re Briefly Gorgeous',
      authors: ['Ocean Vuong'],
      description:
        'A letter from a son to a mother who cannot read. Written when the speaker, Little Dog, is in his late twenties, the letter unearths a family\'s history that began before he was born—a history whose epicenter is rooted in Vietnam—and serves as a doorway into parts of his life his mother has never known.',
      publishedDate: '2019-06-04',
      categories: ['Literary Fiction', 'Memoir'],
      pageCount: 256,
      imageLinks: { thumbnail: coverUrl('9780525562023') },
    },
    praise: [
      {
        quote: 'Extraordinary. A lyric debut of remarkable power.',
        attribution: 'The Observer',
        role: 'Review',
      },
    ],
    authorBio:
      'Ocean Vuong is a Vietnamese-American poet and author. He is the author of the poetry collection Night Sky with Exit Wounds and the novel On Earth We\'re Briefly Gorgeous. He is an assistant professor in the MFA for Poets & Writers at the University of Massachusetts Amherst.',
  },
  {
    id: 'book-57',
    volumeInfo: {
      title: 'Exhalation: Stories',
      authors: ['Ted Chiang'],
      description:
        'Nine stunning stories that span the full breadth of the imagination while running the full gamut of human emotion—from sentient computers that can only profess their love in mathematics to a world where all of our choices give rise to parallel universes.',
      publishedDate: '2019-05-07',
      categories: ['Science Fiction', 'Short Stories'],
      pageCount: 347,
      imageLinks: { thumbnail: coverUrl('9781101947913') },
    },
    praise: [
      {
        quote: 'The greatest science fiction writer of his generation.',
        attribution: 'The New Yorker',
        role: 'Review',
      },
    ],
    authorBio:
      'Ted Chiang is an American science fiction writer. His debut story collection Stories of Your Life and Others includes "Story of Your Life," the basis of the 2016 film Arrival. He has won four Hugo Awards, four Nebula Awards, and four Locus Awards.',
  },
  {
    id: 'book-58',
    volumeInfo: {
      title: 'Perfume: The Story of a Murderer',
      authors: ['Patrick Süskind'],
      description:
        'An enfant terrible is Jean-Baptiste Grenouille, who is born with a superior olfactory sense in an era when the streets of France flow with filth. Taught to be a perfumer, he discovers he has no scent himself. He resolves to create a perfume that will make him loved by all who smell it — whatever the cost.',
      publishedDate: '1985-01-01',
      categories: ['Literary Fiction', 'Historical Fiction', 'Gothic'],
      pageCount: 263,
      imageLinks: { thumbnail: coverUrl('9780375725845') },
    },
    praise: [
      {
        quote: 'A triumphant tour de force. Süskind has written something remarkable.',
        attribution: 'The Times Literary Supplement',
        role: 'Review',
      },
    ],
    authorBio:
      'Patrick Süskind is a German novelist, screenwriter, and playwright. He is best known for his debut novel Perfume, published in 1985, which became one of the best-selling German novels of the twentieth century.',
  },
  {
    id: 'book-59',
    volumeInfo: {
      title: 'The Buried Giant',
      authors: ['Kazuo Ishiguro'],
      description:
        'The Buried Giant begins as a couple, Axl and Beatrice, set off across a mist-shrouded landscape that bears a faint resemblance to post-Arthurian England. There is a strange collective amnesia — no one can quite remember what happened years ago when Arthur was king.',
      publishedDate: '2015-03-03',
      categories: ['Literary Fiction', 'Fantasy', 'Historical Fiction'],
      pageCount: 317,
      imageLinks: { thumbnail: coverUrl('9780307271037') },
    },
    praise: [
      {
        quote: 'Beautiful and masterful. Ishiguro writes with a stillness that is devastating.',
        attribution: 'The Guardian',
        role: 'Review',
      },
    ],
    authorBio:
      'Kazuo Ishiguro is one of the most celebrated writers of his generation. He has won numerous literary awards worldwide including the Man Booker Prize and the Nobel Prize in Literature.',
  },
  {
    id: 'book-60',
    volumeInfo: {
      title: 'The Idiot',
      authors: ['Fyodor Dostoevsky'],
      description:
        'Prince Myshkin, an epileptic, returns to Russia from a Swiss sanatorium deeply good and innocent. This Christ-like figure enters into St. Petersburg society and immediately becomes the center of an intrigue involving Aglaya Ivanovna and the tragic Nastasya Filipovna.',
      publishedDate: '1869-01-01',
      categories: ['Classic Literature', 'Fiction'],
      pageCount: 656,
      imageLinks: { thumbnail: coverUrl('9780140447927') },
    },
    praise: [
      {
        quote: 'A perfect novel. Dostoevsky here creates a tragic hero worthy of Shakespeare.',
        attribution: 'George Steiner',
        role: 'Literary critic',
      },
    ],
    authorBio:
      'Fyodor Dostoevsky is widely considered one of the greatest novelists in the history of Russian and world literature. His works explore the psychological depths of the human soul with unparalleled intensity.',
  },
]

// ── Facet generation ────────────────────────────────────────────────────────
// The five facet fields (rating, moods, language, availability, addedAt) are
// derived deterministically from each seed so the dataset is stable across
// renders and refreshes. Values are plausible rather than authoritative.

/** Original language by author (defaults to English). */
const LANGUAGE_BY_AUTHOR: Record<string, string> = {
  'Fyodor Dostoevsky': 'ru',
  'Mikhail Bulgakov': 'ru',
  'Alexandre Dumas': 'fr',
  'Albert Camus': 'fr',
  'Gabriel García Márquez': 'es',
  'Isabel Allende': 'es',
  'Carlos Ruiz Zafón': 'es',
  'Juan Rulfo': 'es',
  'Italo Calvino': 'it',
  'Umberto Eco': 'it',
  'Elena Ferrante': 'it',
  'Hermann Hesse': 'de',
  'Patrick Süskind': 'de',
  'Paulo Coelho': 'pt',
  'Liu Cixin': 'zh',
  'Yuval Noah Harari': 'he',
}

/** Candidate moods per raw category; a book pools the moods of all its categories. */
const CATEGORY_MOODS: Record<string, Mood[]> = {
  Fantasy: ['Adventurous', 'Epic', 'Whimsical'],
  'Science Fiction': ['Cerebral', 'Adventurous', 'Epic'],
  'Literary Fiction': ['Melancholy', 'Meditative', 'Cerebral'],
  'Classic Literature': ['Meditative', 'Melancholy', 'Epic'],
  Classic: ['Meditative', 'Melancholy'],
  Fiction: ['Meditative', 'Melancholy'],
  Philosophy: ['Cerebral', 'Meditative'],
  Psychology: ['Cerebral', 'Unsettling'],
  'Non-Fiction': ['Cerebral', 'Meditative'],
  Anthropology: ['Cerebral'],
  History: ['Epic', 'Cerebral'],
  'Historical Fiction': ['Epic', 'Melancholy', 'Meditative'],
  'Magical Realism': ['Whimsical', 'Haunting', 'Meditative'],
  Mystery: ['Unsettling', 'Cerebral'],
  Gothic: ['Haunting', 'Unsettling', 'Bleak'],
  'Gothic Horror': ['Haunting', 'Unsettling', 'Bleak'],
  Comedy: ['Whimsical', 'Hopeful'],
  Adventure: ['Adventurous', 'Epic'],
  Memoir: ['Meditative', 'Hopeful', 'Melancholy'],
  Autobiographical: ['Melancholy', 'Meditative'],
  Contemporary: ['Romantic', 'Hopeful', 'Melancholy'],
  'Post-Apocalyptic': ['Bleak', 'Unsettling'],
  Western: ['Bleak', 'Adventurous'],
  Mythology: ['Epic', 'Adventurous'],
  'Short Stories': ['Meditative', 'Cerebral'],
  Environmental: ['Meditative', 'Hopeful'],
  'True Crime': ['Unsettling', 'Bleak'],
  Modernism: ['Cerebral', 'Melancholy'],
  Postmodern: ['Cerebral', 'Unsettling'],
}

/** Deterministic pseudo-random in [0, 1) from an integer seed. */
function frac(n: number): number {
  const x = Math.sin(n * 12.9898) * 43758.5453
  return x - Math.floor(x)
}

const ADDED_BASE = Date.parse('2026-05-01T00:00:00Z')
const DAY_MS = 86_400_000

function enrich(seed: BookSeed, i: number): Book {
  const pool: Mood[] = []
  for (const category of seed.volumeInfo.categories) {
    for (const mood of CATEGORY_MOODS[category] ?? []) {
      if (!pool.includes(mood)) pool.push(mood)
    }
  }
  if (pool.length === 0) pool.push('Meditative')

  const moodCount = Math.min(pool.length, 1 + Math.floor(frac(i + 7) * 3))
  const moods: Mood[] = []
  let cursor = Math.floor(frac(i + 13) * pool.length)
  while (moods.length < moodCount) {
    const candidate = pool[cursor % pool.length]
    if (!moods.includes(candidate)) moods.push(candidate)
    cursor++
  }

  const author = seed.volumeInfo.authors[0] ?? ''
  const addedDays = Math.floor(frac(i + 41) * 540 + i * 6)

  return {
    ...seed,
    rating: Math.round((3.6 + frac(i + 21) * 1.3) * 10) / 10, // 3.6–4.9
    moods,
    language: LANGUAGE_BY_AUTHOR[author] ?? 'en',
    availability: frac(i + 31) < 0.15 ? 'preorder' : 'in-library',
    addedAt: new Date(ADDED_BASE - addedDays * DAY_MS).toISOString().slice(0, 10),
  }
}

export const BOOKS: Book[] = SEEDS.map(enrich)

export const FEATURED_BOOK = BOOKS[2]
