// Glossaries for English learners, one per Substack article.
// To add a new list, copy an entry in `wordLists` below and change its text.
// `slug` becomes the web address: anglomedia.ma/glossary/<slug>

export type Category = "Technology" | "Business and money" | "Government and law" | "Everyday English";

export type Word = {
  term: string;
  // noun, verb, adjective, phrase, idiom...
  type: string;
  meaning: string;
  // A sentence from the article, or a simple one that uses the word.
  example: string;
  category: Category;
};

export type Name = {
  name: string;
  about: string;
};

export type WordList = {
  slug: string;
  title: string;
  date: string; // YYYY-MM-DD
  summary: string;
  // Link to the article on Substack. Leave empty until it is published.
  articleUrl: string;
  words: Word[];
  names: Name[];
};

export const categories: Category[] = [
  "Technology",
  "Business and money",
  "Government and law",
  "Everyday English",
];

export const wordLists: WordList[] = [
  {
    slug: "nvidia-is-an-israeli-company",
    title: "NVIDIA Is an Israeli Company",
    date: "2026-12-04",
    summary:
      "Chips, money and power. The words you need to follow K. Barrett Bilali's opinion piece on Nvidia, Israel and Washington.",
    articleUrl: "https://kbarrettbilali.substack.com/p/nvidia-is-an-israeli-company-almost",
    words: [
      // Technology
      {
        term: "chip",
        type: "noun",
        meaning: "A very small electronic part that makes a computer, phone or car work. Also called a microchip or semiconductor.",
        example: "Nvidia is the world's most important maker of AI chips.",
        category: "Technology",
      },
      {
        term: "GPU (graphics processing unit)",
        type: "noun",
        meaning: "A chip first made to draw 3D pictures for video games. It does thousands of simple calculations at the same time, so it is very good for artificial intelligence. A normal computer chip, the CPU, does complex jobs mostly one after another.",
        example: "With these links, an Nvidia GPU becomes an AI supercomputer.",
        category: "Technology",
      },
      {
        term: "AI (artificial intelligence)",
        type: "noun",
        meaning: "Computer systems that can do things that usually need a human mind, such as understanding language or recognizing pictures.",
        example: "The part of Nvidia that makes modern AI work was invented in Israel.",
        category: "Technology",
      },
      {
        term: "AI model",
        type: "noun",
        meaning: "A computer program that has learned from huge amounts of data. Chatbots run on AI models.",
        example: "Deci shrinks AI models so they run faster.",
        category: "Technology",
      },
      {
        term: "supercomputer",
        type: "noun",
        meaning: "An extremely powerful computer, often made of thousands of smaller computers working together.",
        example: "Linked together, thousands of chips act as one AI supercomputer.",
        category: "Technology",
      },
      {
        term: "interconnect",
        type: "noun",
        meaning: "A very fast link that lets many chips share information and work as one machine.",
        example: "Mellanox made the high-speed interconnects that link Nvidia's chips.",
        category: "Technology",
      },
      {
        term: "networking",
        type: "noun",
        meaning: "The cables, switches and software that connect computers so they can share information.",
        example: "Nvidia's networking business posted more than $21 billion in a single quarter.",
        category: "Technology",
      },
      {
        term: "data center",
        type: "noun",
        meaning: "A large building full of computers that store information and run websites, apps and AI.",
        example: "Partners will install 200,000 GPUs in Israeli data centers by 2030.",
        category: "Technology",
      },
      {
        term: "cluster",
        type: "noun",
        meaning: "A group of similar things close together. In computing, a group of connected machines that share one job.",
        example: "Run:ai schedules work across GPU clusters.",
        category: "Technology",
      },
      {
        term: "cloud services",
        type: "noun",
        meaning: "Computer power and storage that a company rents over the internet instead of owning the machines.",
        example: "Morocco will buy chips, networking and cloud services from the same small circle.",
        category: "Technology",
      },
      {
        term: "data storage",
        type: "noun",
        meaning: "Systems that keep large amounts of digital information safe and ready to use.",
        example: "Nvidia bought the data storage firm Excelero.",
        category: "Technology",
      },
      {
        term: "know-how",
        type: "noun",
        meaning: "Practical knowledge and skill for doing something.",
        example: "Mellanox had the know-how to make high-speed links.",
        category: "Technology",
      },

      // Business and money
      {
        term: "acquisition",
        type: "noun",
        meaning: "The act of one company buying another company. The verb is acquire.",
        example: "That acquisition paid off big time.",
        category: "Business and money",
      },
      {
        term: "revenue",
        type: "noun",
        meaning: "All the money a company receives from selling things, before costs are paid.",
        example: "Networking revenue topped $21 billion.",
        category: "Business and money",
      },
      {
        term: "quarter",
        type: "noun",
        meaning: "In business, a period of three months. A year has four quarters.",
        example: "The networking business earned more than $21 billion in the third quarter of 2026.",
        category: "Business and money",
      },
      {
        term: "stake",
        type: "noun",
        meaning: "A share in owning a company.",
        example: "Cantor held an Nvidia stake worth about $1.2 billion.",
        category: "Business and money",
      },
      {
        term: "trust",
        type: "noun",
        meaning: "A legal arrangement where someone looks after money or property for another person.",
        example: "Lutnick moved his stake into trusts for his adult children.",
        category: "Business and money",
      },
      {
        term: "stock offering",
        type: "noun",
        meaning: "When a company sells new shares to investors to raise money.",
        example: "Cantor acted as a sales agent for a stock offering by Bitdeer.",
        category: "Business and money",
      },
      {
        term: "supply chain",
        type: "noun",
        meaning: "All the companies involved in making a product and getting it to customers.",
        example: "Cantor arranged financing for companies in Nvidia's supply chain.",
        category: "Business and money",
      },
      {
        term: "stablecoin",
        type: "noun",
        meaning: "A kind of digital money designed to keep the same value as a normal currency, usually one U.S. dollar.",
        example: "Tether is the best-known stablecoin issuer.",
        category: "Business and money",
      },
      {
        term: "crypto (cryptocurrency)",
        type: "noun",
        meaning: "Digital money that exists only on computer networks and is not issued by a central bank.",
        example: "World Liberty Financial is the Trump family's crypto company.",
        category: "Business and money",
      },
      {
        term: "custodian",
        type: "noun",
        meaning: "A person or company that keeps something safe for someone else.",
        example: "Cantor acts as custodian for the stablecoin issuer Tether.",
        category: "Business and money",
      },
      {
        term: "windfall",
        type: "noun",
        meaning: "A large amount of money that comes suddenly or unexpectedly.",
        example: "This huge windfall made Mellanox, in effect, Israel's largest company by revenue.",
        category: "Business and money",
      },
      {
        term: "percentage point",
        type: "noun",
        meaning: "The difference between two percentages. From 3.4% to 5.6% is a rise of 2.2 percentage points.",
        example: "Nvidia's activity will add 2.2 percentage points to Israel's growth.",
        category: "Business and money",
      },
      {
        term: "multinational",
        type: "adjective / noun",
        meaning: "A company that operates in many countries.",
        example: "The legend tells that the multinational corporation was founded on a napkin.",
        category: "Business and money",
      },

      // Government and law
      {
        term: "export controls",
        type: "noun",
        meaning: "Government rules that limit which products can be sold to other countries.",
        example: "The United States uses export controls to keep its best AI chips out of China.",
        category: "Government and law",
      },
      {
        term: "Entity List",
        type: "noun",
        meaning: "A U.S. government blacklist of foreign companies. Companies on it cannot buy American technology without special permission.",
        example: "Commerce finally listed Megaspeed and six affiliates on Nov. 23.",
        category: "Government and law",
      },
      {
        term: "blacklist",
        type: "verb / noun",
        meaning: "To officially put a person or company on a list of those who are banned or not trusted.",
        example: "Four departments wanted Megaspeed blacklisted for months.",
        category: "Government and law",
      },
      {
        term: "conflict of interest",
        type: "noun",
        meaning: "A situation where an official's personal or family money could be affected by decisions they make in their job.",
        example: "When a public official's family stands to gain from his official acts, it is called a conflict of interest.",
        category: "Government and law",
      },
      {
        term: "under oath",
        type: "phrase",
        meaning: "Having formally promised to tell the truth, for example in court or before a government committee.",
        example: "Huang admitted under oath that Nvidia had made a promise to Beijing.",
        category: "Government and law",
      },
      {
        term: "testify",
        type: "verb",
        meaning: "To speak officially as a witness, for example in court or at a government hearing.",
        example: "Testifying before the Banking Committee on Dec. 3, Huang confirmed the agreement.",
        category: "Government and law",
      },
      {
        term: "hearing",
        type: "noun",
        meaning: "An official meeting where lawmakers or judges listen to people answer questions.",
        example: "Lutnick survived the hearings and continues as commerce secretary.",
        category: "Government and law",
      },
      {
        term: "committee",
        type: "noun",
        meaning: "A small group of lawmakers chosen to study one subject, such as banking.",
        example: "Huang appeared before the Senate Banking Committee.",
        category: "Government and law",
      },
      {
        term: "non-public agreement",
        type: "noun",
        meaning: "An agreement that was not announced or shared with the public.",
        example: "\"It's a non-public agreement,\" Huang said.",
        category: "Government and law",
      },
      {
        term: "allege",
        type: "verb",
        meaning: "To say that something bad is true without fully proving it. The noun is allegation.",
        example: "Critics allege the money was the price of access.",
        category: "Government and law",
      },
      {
        term: "sovereignty",
        type: "noun",
        meaning: "A country's full power to govern itself without control from others.",
        example: "Rabat should protect its interests and national sovereignty.",
        category: "Government and law",
      },
      {
        term: "separation of church and state",
        type: "phrase",
        meaning: "The idea that religion and government should stay apart.",
        example: "The separation of church and state was a crucial tenet of the American republic.",
        category: "Government and law",
      },

      // Everyday English
      {
        term: "provocative",
        type: "adjective",
        meaning: "Meant to make people react strongly, or to make them think or argue.",
        example: "The headline on this opinion is purposely provocative.",
        category: "Everyday English",
      },
      {
        term: "center of gravity",
        type: "phrase",
        meaning: "The most important part or place of something; where its real weight lies.",
        example: "Three things tell a different story about where the company's center of gravity lies.",
        category: "Everyday English",
      },
      {
        term: "vested interest",
        type: "phrase",
        meaning: "A strong personal reason, often about money, for wanting something to happen.",
        example: "Israel has had a vested interest in AI technology and Nvidia for years.",
        category: "Everyday English",
      },
      {
        term: "hostile takeover",
        type: "phrase",
        meaning: "When a company or group takes control of another company against the wishes of its leaders.",
        example: "At first I thought it was a hostile takeover.",
        category: "Everyday English",
      },
      {
        term: "pay off (big time)",
        type: "phrasal verb / idiom",
        meaning: "To bring a good result. \"Big time\" is informal and means \"very much.\"",
        example: "That acquisition paid off big time.",
        category: "Everyday English",
      },
      {
        term: "crown jewel",
        type: "idiom",
        meaning: "The most valuable thing that a person, company or country owns.",
        example: "An American company promised to keep a crown-jewel technology out of America.",
        category: "Everyday English",
      },
      {
        term: "hold the pen",
        type: "idiom",
        meaning: "To be the person who has the power to write or decide something.",
        example: "\"But Commerce has the pen,\" Bessent said.",
        category: "Everyday English",
      },
      {
        term: "survivor",
        type: "noun",
        meaning: "A person who continues to live or succeed after something very difficult.",
        example: "Lutnick is a survivor.",
        category: "Everyday English",
      },
      {
        term: "scrutiny",
        type: "noun",
        meaning: "Very careful and critical examination.",
        example: "Lutnick survived the hearings and public scrutiny.",
        category: "Everyday English",
      },
      {
        term: "patron",
        type: "noun",
        meaning: "A powerful person who supports and protects another person or organization.",
        example: "Donald Trump has made himself Nvidia's most powerful patron.",
        category: "Everyday English",
      },
      {
        term: "tenet",
        type: "noun",
        meaning: "A basic principle or belief.",
        example: "It was a crucial tenet in the development of the American republic.",
        category: "Everyday English",
      },
      {
        term: "funnel",
        type: "verb",
        meaning: "To send money or goods through a particular route, often secretly.",
        example: "Megaspeed is suspected of funneling Nvidia chips to Chinese customers.",
        category: "Everyday English",
      },
      {
        term: "nemesis",
        type: "noun",
        meaning: "A long-standing enemy or rival.",
        example: "Why would a company make promises to its country's nemesis?",
        category: "Everyday English",
      },
      {
        term: "in effect",
        type: "phrase",
        meaning: "In reality, even if not officially.",
        example: "Mellanox became, in effect, Israel's largest company by revenue.",
        category: "Everyday English",
      },
    ],
    names: [
      { name: "Nvidia", about: "An American company, based in Santa Clara, California, that makes most of the world's AI chips." },
      { name: "Jensen Huang", about: "Nvidia's co-founder and chief executive." },
      { name: "Mellanox Technologies", about: "An Israeli networking company in Yokneam that Nvidia bought for $6.9 billion. It is now Nvidia's networking division." },
      { name: "Howard Lutnick", about: "The U.S. secretary of commerce, whose department controls which chips can be sold abroad." },
      { name: "Cantor Fitzgerald", about: "A Wall Street bank that Lutnick ran for three decades. His sons now run it." },
      { name: "Commerce Department", about: "The U.S. government department that decides which American technology may be sold to other countries." },
      { name: "Scott Bessent", about: "The U.S. treasury secretary." },
      { name: "Megaspeed", about: "A Singapore company suspected of sending Nvidia chips to China. It is now on the U.S. Entity List." },
      { name: "World Liberty Financial", about: "A cryptocurrency company started by the Trump family in 2024." },
      { name: "Blackwell and Rubin", about: "The names of Nvidia's newest families of AI chips." },
      { name: "H200", about: "An older Nvidia AI chip that the U.S. allowed to be sold to approved buyers in China." },
      { name: "Yokneam and Kiryat Tivon", about: "Towns in northern Israel. Yokneam is home to Nvidia's largest Israeli office, and Kiryat Tivon will have its new campus." },
      { name: "Bank of Israel", about: "Israel's central bank." },
    ],
  },
];

// Article address without query or trailing slash, for matching feed links.
function articleKey(url: string) {
  return url.split(/[?#]/)[0].replace(/\/$/, "");
}

// The glossary for a Substack article, if there is one.
export function getGlossaryForArticle(url: string) {
  return wordLists.find((list) => list.articleUrl && articleKey(list.articleUrl) === articleKey(url));
}

export function getWordList(slug: string) {
  return wordLists.find((list) => list.slug === slug);
}
