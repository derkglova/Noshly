// Offline result for the sample buttons, so the demo works without Wi-Fi.
// Same shape the backend returns from POST /api/scan.
export const SAMPLE_RESULT = {
  name: "Kuih Lapis",
  description: "Layered steamed cake, a sweet Malaysian kuih",
  confidence: "high",
  ingredients: ["Rice flour", "Tapioca flour", "Coconut milk (santan)", "Sugar", "Pandan", "Food colouring"],
  notes: [
    { type: "ok", title: "Usually vegetarian", detail: "No meat or egg in the classic recipe" },
    { type: "warn", title: "Contains coconut", detail: "Skip it if you react to coconut" },
    { type: "info", title: "Often gluten-free", detail: "Made with rice and tapioca flour, but stalls may vary" },
  ],
  vendorQuestion: {
    malay: "Kuih ni ada guna telur atau kacang tak?",
    english: "Does this kuih have any egg or nuts?",
  },
};
