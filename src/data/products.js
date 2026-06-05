import grapesImg from "../assets/GRAPES.png";
import bananaImg from "../assets/BANANA.png";
import pomegranateImg from "../assets/POMEGRANATES.png";
import gherkinImg from "../assets/GHERKIN.png";
import riceImg from "../assets/RICE.png";
import teaImg from "../assets/TEA.png";
import cornImg from "../assets/CORN.png";
import coffeeImg from "../assets/COFFEE.png";
import appleImg from "../assets/apple.png";
import orangeImg from "../assets/orange.png";

export const exportProducts = [
  {
    id: "grapes",
    title: "Table Grapes",
    image: grapesImg,
    description:
      "We offer five varieties of table grapes: Thompson White Seedless, Super Sonaka White Seedless, Flame Red Seedless, Sharad Black Seedless and Jumbo Black Seedless.",
  },
  {
    id: "banana",
    title: "Cavendish Banana",
    image: bananaImg,
    description:
      "We have the ability to harvest, process and pack Indian Cavendish Banana in any required quantity and are seeking to expand our supply to international markets.",
  },
  {
    id: "pomegranate",
    title: "Pomegranates",
    image: pomegranateImg,
    description:
      "We specialise in the supply of exquisite Bhagwa variety pomegranates from Maharashtra State.",
  },
  {
    id: "gherkin",
    title: "Gherkin",
    image: gherkinImg,
    description:
      "We collect handpicked gherkins directly from farmers, cultivated organically under our supervision from seeding to harvesting, at our own hygienic processing facility.",
  },
  {
    id: "rice",
    title: "Rice",
    image: riceImg,
    description:
      "We offer white basmati rice which is high in nutritional value, with excellent natural sweet taste and rich aroma. Export quality — free from impurities, longer shelf life, average grain length 8.3mm before cooking.",
  },
  {
    id: "tea",
    title: "Tea",
    image: teaImg,
    description:
      "We have an unrivalled commitment and passion to making great teas. We do not own tea gardens, so we are free to select the very best quality teas every time.",
  },
  {
    id: "corn",
    title: "Vacuum Packed Corn",
    image: cornImg,
    description:
      "We offer boiled corn of Syngenta Sugar-75 variety in vacuum pack. Corns are carefully selected and processed in retort chambers at 121°C for a shelf life of 12 months.",
  },
  {
    id: "coffee",
    title: "Coffee",
    image: coffeeImg,
    description:
      "We offer instant 100% coffee — Indian Arabica and Indian Robusta.",
  },
];

export const importProducts = [
  {
    id: "apple",
    title: "Apple",
    image: appleImg,
    description:
      "Premium apples sourced from trusted growers, graded and packed for import markets with consistent quality and freshness.",
  },
  {
    id: "orange",
    title: "Orange",
    image: orangeImg,
    description:
      "Fresh oranges with uniform sizing and grading, supplied through reliable cold-chain logistics for import buyers.",
  },
];

export const allProducts = [...exportProducts, ...importProducts];
