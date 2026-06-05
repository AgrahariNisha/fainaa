import certBlank from "../assets/cert-blank.svg";
import certAeo from "../assets/RIHAN/CERTIFICATE/AEO.jpg";
import certAgmark from "../assets/RIHAN/CERTIFICATE/AGMARK.png";
import certBrcgs from "../assets/RIHAN/CERTIFICATE/BRCGS GLOBAL STANDARD for FOOD SAFETY.jpg";
import certGlobalgap from "../assets/RIHAN/CERTIFICATE/Global G.A.P. Global Good Agricultural Practices.png";
import certGrasp from "../assets/RIHAN/CERTIFICATE/GRASP Global G.A.P GLOBAL G.A.P Risk Assessment on Social Practice-.png";
import certSedex from "../assets/RIHAN/CERTIFICATE/Sedex SMETA Sedex Supplier Ethical Data Exchange.jpg";
import certStarExport from "../assets/RIHAN/CERTIFICATE/STAR EXPORT HOUSE.png";

export const certificationsPageData = {
  title: "Qualification and Authentication",
  subtitle:
    "Internationally recognised certifications that demonstrate our commitment to quality, safety and ethical trade.",
  categories: [
    {
      id: "export",
      title: "Export Certifications",
      items: [
        { name: "APEDA", image: certBlank, isPlaceholder: true },
        { name: "IEC", subtitle: "Importer-Exporter Code", image: certBlank, isPlaceholder: true },
        { name: "Agmark", image: certAgmark },
        { name: "AEO", subtitle: "Indian Customs", image: certAeo },
        { name: "Star Export House", image: certStarExport },
        { name: "Coconut Development Board", image: certBlank, isPlaceholder: true },
      ],
    },
    {
      id: "food-safety",
      title: "Food Safety Certifications",
      items: [
        {
          name: "BRC",
          subtitle: "BRC British Retail Consortium",
          description: "BRGS Food Safety CERTIFICATED",
          image: certBrcgs,
        },
        {
          name: "FSSAI",
          subtitle: "FSSAI Food Safety and Standards Authority of India",
          image: certBlank,
          isPlaceholder: true,
        },
      ],
    },
    {
      id: "social",
      title: "Social Certifications",
      items: [
        {
          name: "GRASP",
          subtitle: "GRASP Global G.A.P – GLOBALG.A.P Risk Assessment on Social Practice",
          image: certGrasp,
        },
        {
          name: "Rainforest Alliance",
          subtitle: "Rainforest Alliance Certified",
          image: certBlank,
          isPlaceholder: true,
        },
        {
          name: "Sedex SMETA",
          subtitle: "Sedex Supplier Ethical Data Exchange",
          image: certSedex,
        },
      ],
    },
    {
      id: "field",
      title: "Field Certifications",
      items: [
        {
          name: "Global G.A.P",
          subtitle: "Global G.A.P – Global Good Agricultural Practices",
          image: certGlobalgap,
        },
        {
          name: "Global G.A.P SPRING",
          subtitle: "Global G.A.P SPRING – Sustainable Program for Irrigation and Groundwater",
          image: certBlank,
          isPlaceholder: true,
        },
      ],
    },
  ],
};
