export const paragraphs = [
  "A franchise allows an independent business to operate under the name of an established brand. For example, many brand name gas stations, such as Mobil, chain restaurants, such as McDonald's, and convenience stores, such as Qwik Stop, are independently owned, but whether they are on the east coast or the west coast, they have the same name, the same signs, the same look, and they sell the same products.",
  "The franchisor is the company that owns the established brand name. The franchisee is the person who wants to set up business. The franchisor grants to the franchisee the right to sell or produce the brand name product. For example, an independent bottling company, owned by a local entrepreneur, can produce a brand name soft drink, such as Coca-Cola, in return for an initial fee and ongoing royalties paid to the franchisor. The franchisee gains the use of a well-known trademark and has the right to use the franchisor's system of doing business and selling its products or services.",
];
export const insertionParagraph = [
  "Buying a franchise instead of setting up an independent company can help the would-be entrepreneur avoid many of the difficulties and mistakes that inexperienced owners face when trying to start a company from scratch. The franchisee gets a proven system of operation, training in how to use it, and on-going support.",
  "Reputable franchisors conduct market research before selling a new outlet, so the franchisee can be confident that there is a demand for the product or service.",
  "Franchisees enjoy the benefit of strength in numbers.",
  "By comparison, independent operators have to negotiate on their own, usually getting less favorable terms.",
];
export const closingParagraph = "It has been estimated that within the next decade over 50% of the U.S. retail economy will be in franchising. One factor contributing to the growth of franchising is the professional reputation and regulation of the industry. In the 1970's, franchisors recognized that unscrupulous business practices were jeopardizing the franchise business model, and they established the International Franchise Association (IFA) to set standards of ethics for the industry. On the governmental regulatory side, the United States Federal Trade Commission and at least 15 states established standards that ultimately led to the creation of the Uniform Franchise Offering Circular (UFOC). The UFOC requires that franchisors provide full disclosure of all of the rights, obligations, and costs associated with establishing the franchise. The document must reveal detailed information about the franchisor and its officers; litigation history; and professionally audited financial statements. The establishment of the IFA, coupled with U.S. state and federal regulations, has helped to ensure the future of franchising as a viable business format.";
export const insertion = "They realize significant pricing discounts by joining together with many others to buy materials, supplies, and services, such as advertising.";
export const questions = [
  { prompt: 'The word "unscrupulous" as used in the passage means:', options: ["unprofitable", "entrepreneurial", "secret", "dishonest"], correct: "dishonest", reason: "El cuarto párrafo contrasta esas prácticas con los estándares éticos que se establecieron para combatirlas." },
  { prompt: 'What is the purpose of the "Uniform Franchise Offering Circular" mentioned in Paragraph 4?', options: ["To protect purchasers of franchises", "To advertise franchising opportunities", "To ensure that all franchises establish similar startup fees", "To encourage international investment in franchises"], correct: "To protect purchasers of franchises", reason: "Según el cuarto párrafo, el documento obliga a revelar costos, obligaciones e información financiera para que el comprador conozca las condiciones." },
  { prompt: "All of the following are benefits of franchising that are mentioned in the passage EXCEPT:", options: ["Receiving training", "Obtaining legal advice", "Avoiding common errors", "Using an established trademark"], correct: "Obtaining legal advice", reason: "Los párrafos dos y tres mencionan la marca, la capacitación y la prevención de errores. La asesoría legal es la excepción." },
  { prompt: 'Why does the passage mention "the east coast" and "the west coast"?', options: ["To indicate places where franchising first began", "To explain that franchising has been profitable in the most heavily populated areas", "To emphasize that franchises that are distant from one another are nevertheless similar", "To give examples of places where franchising has been dominated by large, powerful companies"], correct: "To emphasize that franchises that are distant from one another are nevertheless similar", reason: "El primer párrafo compara dos costas para mostrar que establecimientos distantes comparten nombre, imagen y productos." },
];
const summaryOptions = [
  "A franchise allows people who want to start a business to escape many of the pitfalls of being an independent owner.",
  "Franchising is less risky than it used to be, thanks to ethical standards developed by the industry and regulations established by the government.",
  "Franchisors research various aspects of the market to determine the demand for the product.",
  "A number of states set up standards for business practices that led to the Uniform Franchise Offering Circular (UFOC).",
  "Mobil, McDonald's, Qwik Stop, and Coca-Cola are well known brand names.",
  "A franchisee benefits from the brand name of the franchisor and from various types of help that the franchisor offers in exchange for fees paid.",
];
export const summary = {
  prompt: "Franchising has been increasing in popularity as a business format for several decades.",
  options: summaryOptions,
  answers: [summaryOptions[0], summaryOptions[1], summaryOptions[5]],
  reason: "Las tres ideas principales son el acceso a una marca y apoyo a cambio de pagos, las ventajas frente a empezar por cuenta propia y la protección que aportan los estándares éticos y la regulación. Las demás frases son detalles o ejemplos.",
};
