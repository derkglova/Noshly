// Ingredient icons: 24x24, 2px stroke, colour = currentColor
// Usage: el.innerHTML = icon('prawn', 26)
export const ICONS = {
  "chicken": "<ellipse cx=\"15\" cy=\"9\" rx=\"6.5\" ry=\"5\" transform=\"rotate(-45 15 9)\"/><path d=\"M10.8 13.2 6.5 17.5\"/><circle cx=\"4.6\" cy=\"17.6\" r=\"1.7\"/><circle cx=\"6.4\" cy=\"19.4\" r=\"1.7\"/>",
  "beef": "<path d=\"M3.5 13.5C3.5 8 7.5 4 13 4c5 0 8 3 7.5 7.5S15.5 20 10.5 20C6 20 3.5 17.5 3.5 13.5z\"/><circle cx=\"14\" cy=\"10.5\" r=\"2.5\"/><path d=\"M7.5 14.5c1.5 1.5 3.5 2 5.5 1.5\"/>",
  "mutton": "<circle cx=\"9\" cy=\"9\" r=\"6\"/><circle cx=\"9\" cy=\"9\" r=\"2.5\"/><path d=\"M13.2 13.2 18.5 18.5\"/><circle cx=\"20.3\" cy=\"18\" r=\"1.6\"/><circle cx=\"18\" cy=\"20.3\" r=\"1.6\"/>",
  "pork": "<circle cx=\"12\" cy=\"13\" r=\"8\"/><path d=\"M6.5 7.2 5 3.5l4 1.8M17.5 7.2 19 3.5l-4 1.8\"/><ellipse cx=\"12\" cy=\"15.5\" rx=\"3.5\" ry=\"2.5\"/><circle cx=\"10.8\" cy=\"15.5\" r=\"0.8\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"13.2\" cy=\"15.5\" r=\"0.8\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"9\" cy=\"11\" r=\"1\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"15\" cy=\"11\" r=\"1\" fill=\"currentColor\" stroke=\"none\"/>",
  "fish": "<path d=\"M6 12c2.5-3.5 5.5-5 9-5 3 0 5.5 2.2 6.5 5-1 2.8-3.5 5-6.5 5-3.5 0-6.5-1.5-9-5z\"/><path d=\"M6 12 2 8v8z\"/><path d=\"M12 9.5c.8 1.5.8 3.5 0 5\"/><circle cx=\"17\" cy=\"11\" r=\"1.1\" fill=\"currentColor\" stroke=\"none\"/>",
  "anchovies": "<path d=\"M4 8c3-2 8-2.5 13-1l3-2v6l-3-2c-5 1.5-10 1-13-1z\"/><path d=\"M4 16c3-2 8-2.5 13-1l3-2v6l-3-2c-5 1.5-10 1-13-1z\"/><circle cx=\"7\" cy=\"7.8\" r=\"0.8\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"7\" cy=\"15.8\" r=\"0.8\" fill=\"currentColor\" stroke=\"none\"/>",
  "prawn": "<path d=\"M18 5c-6 0-11 4-11 9 0 3 2 5 5 5h2\"/><path d=\"M14 19l3.5-2.5M14 19l3.5 2.5\"/><path d=\"M18 5l3-2.5M18 5l4 .5\"/><path d=\"M12.5 7.2l1.5 3M9.8 9.5l2.7 2M8.3 13h3.2M8.6 16.3l3-1\"/>",
  "squid": "<path d=\"M12 2c3 3 4.5 6.5 4.5 10h-9C7.5 8.5 9 5 12 2z\"/><path d=\"M9 12v5c0 2-1 3-2.5 4M11 12v9M13 12v9M15 12v5c0 2 1 3 2.5 4\"/><circle cx=\"10.5\" cy=\"9\" r=\"1.1\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"13.5\" cy=\"9\" r=\"1.1\" fill=\"currentColor\" stroke=\"none\"/>",
  "shell": "<path d=\"M12 19 4 10a8 8 0 0 1 16 0z\"/><path d=\"M12 19 8.5 4.8M12 19V3M12 19l3.5-14.2\"/><path d=\"M10 19h4l-.8 2.5h-2.4z\"/>",
  "egg": "<path d=\"M12 3c-4 0-7 6-7 10a7 7 0 0 0 14 0c0-4-3-10-7-10z\"/><path d=\"M9 9.5c.5-1.5 1.3-2.5 2.2-3\"/>",
  "tofu": "<path d=\"M4 9l4-4h12v10l-4 4H4z\"/><path d=\"M4 9h12v10M16 9l4-4\"/><circle cx=\"7.5\" cy=\"12.5\" r=\"1.1\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"11.5\" cy=\"14\" r=\"1.1\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"8.5\" cy=\"16\" r=\"1.1\" fill=\"currentColor\" stroke=\"none\"/>",
  "rice": "<path d=\"M3.5 12h17a8.5 8.5 0 0 1-17 0z\"/><path d=\"M6 12c1-3.5 3.3-5 6-5s5 1.5 6 5\"/><path d=\"M10 9.5h.01M13.5 9h.01M12 10.8h.01\" stroke-width=\"2.4\"/>",
  "noodles": "<path d=\"M3.5 12h17a8.5 8.5 0 0 1-17 0z\"/><path d=\"M8 12c0-2 1.2-3-.2-5M11.5 12c0-2 1.2-3-.2-5\"/><path d=\"M14.5 3 18.5 12M18 2l3.5 9\"/>",
  "flour": "<path d=\"M7.5 7.5C5.5 10 4.5 14 5.2 18a3 3 0 0 0 3 3h7.6a3 3 0 0 0 3-3c.7-4-.3-8-2.3-10.5\"/><path d=\"M7.5 7.5h9l-1.5-3.5H9z\"/><path d=\"M12 11v6M10 12.5c.7.2 1.5.8 2 1.5.5-.7 1.3-1.3 2-1.5\"/>",
  "wheat": "<path d=\"M12 21V8\"/><path d=\"M12 8c-2-1-3-3-3-5 2 0 3 1.5 3 3M12 8c2-1 3-3 3-5-2 0-3 1.5-3 3\"/><path d=\"M12 13c-2-1-4-1-5-3 2-.5 4 .5 5 2M12 13c2-1 4-1 5-3-2-.5-4 .5-5 2\"/><path d=\"M12 17.5c-2-1-4-1-5-3 2-.5 4 .5 5 2M12 17.5c2-1 4-1 5-3-2-.5-4 .5-5 2\"/>",
  "bread": "<path d=\"M6 10C3 10 3 4 7 4h10c4 0 4 6 1 6v9a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1z\"/><path d=\"M9.5 13.5l2 1.5M13 12l1.5 2\"/>",
  "coconut": "<circle cx=\"12\" cy=\"13\" r=\"8\"/><circle cx=\"10\" cy=\"11\" r=\"1.1\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"14\" cy=\"11\" r=\"1.1\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"12\" cy=\"14.5\" r=\"1.1\" fill=\"currentColor\" stroke=\"none\"/><path d=\"M15 5.5c1-1.5 2.5-2.5 4-2.5\"/>",
  "chilli": "<path d=\"M14 3c0 2 1 3 3 3\"/><path d=\"M17 6c2 4-1 13-11 14 4-3 6-7 6-11 0-2 2-4 5-3z\"/>",
  "sambal": "<path d=\"M3.5 13.5h17l-2.2 6a1.5 1.5 0 0 1-1.4 1H7.1a1.5 1.5 0 0 1-1.4-1z\"/><path d=\"M7 13.5c0-3.5 2.2-5.5 5-5.5s5 2 5 5.5\"/><path d=\"M12 8c0-2 1-3.5 2.5-4\"/><circle cx=\"10\" cy=\"11.5\" r=\"0.9\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"13.5\" cy=\"11\" r=\"0.9\" fill=\"currentColor\" stroke=\"none\"/>",
  "onion": "<path d=\"M12 3c0 3-6.5 5.5-6.5 11a6.5 6.5 0 0 0 13 0C18.5 8.5 12 6 12 3z\"/><path d=\"M12 6.5c0 3-3 5-3 9M12 6.5c0 3 3 5 3 9\"/><path d=\"M10 21l-1 1.5M12 21v1.5M14 21l1 1.5\"/>",
  "aromatics": "<path d=\"M12 3c-.5 3-7 5-7 11a5 5 0 0 0 5 5h4a5 5 0 0 0 5-5c0-6-6.5-8-7-11z\"/><path d=\"M12 8v11M9 10c-1.2 3-.7 6 .8 9M15 10c1.2 3 .7 6-.8 9\"/><path d=\"M10 21.5h4\"/>",
  "leaf": "<path d=\"M6 21c0-8 4-14 12-18-2 8-6 14-12 18z\"/><path d=\"M6 21c2-5 5-9 9-13\"/>",
  "vegetable": "<path d=\"M12 21c-3.5 0-5.5-3-5.5-8S8.5 4 12 3c3.5 1 5.5 5 5.5 10s-2 8-5.5 8z\"/><path d=\"M12 21V8M12 12.5l-3-2M12 16l3-2\"/>",
  "tomato": "<circle cx=\"12\" cy=\"13.5\" r=\"7.5\"/><path d=\"M8.5 6.5c1.2 1 2.4 1 3.5 0 1.1 1 2.3 1 3.5 0M12 6.5V3\"/>",
  "root": "<path d=\"M7 20c-2-4 0-9 4-12 3-2 6-2 7-1s1 4-1 7c-3 4-8 7-10 6z\"/><path d=\"M18 7l2.5-3.5M9 13.5l2 1.5M12 11l1.5 1.5\"/><path d=\"M7 20l-2.5 1.5\"/>",
  "fruit": "<path d=\"M12 7.5c-2-1.8-7-1.8-8 2.2-1 5 2 10.8 5 10.8 1 0 2-.8 3-.8s2 .8 3 .8c3 0 6-5.8 5-10.8-1-4-6-4-8-2.2z\"/><path d=\"M12 7.5c0-2 .8-3.8 2.5-4.5\"/><path d=\"M13 5.5c1.5-1.5 3.5-1.8 5-1\"/>",
  "beans": "<ellipse cx=\"8.5\" cy=\"9\" rx=\"3.5\" ry=\"5\" transform=\"rotate(-30 8.5 9)\"/><ellipse cx=\"15.5\" cy=\"15\" rx=\"3.5\" ry=\"5\" transform=\"rotate(-30 15.5 15)\"/><path d=\"M7.5 7.5c1 1 1.5 2.5 1 3.5M14.5 13.5c1 1 1.5 2.5 1 3.5\"/>",
  "peanut": "<path d=\"M12 3a4 4 0 0 0-4 4c0 2 1.2 3 1.2 5S8 15 8 17a4 4 0 0 0 8 0c0-2-1.2-3-1.2-5S16 9 16 7a4 4 0 0 0-4-4z\"/><circle cx=\"11\" cy=\"7\" r=\"0.8\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"13\" cy=\"9\" r=\"0.8\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"11\" cy=\"16\" r=\"0.8\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"13\" cy=\"18\" r=\"0.8\" fill=\"currentColor\" stroke=\"none\"/>",
  "tree-nut": "<path d=\"M4 10.5c0-3 3.6-5.5 8-5.5s8 2.5 8 5.5z\"/><path d=\"M12 5V2.5\"/><path d=\"M5.5 10.5c0 6 3 9.8 6.5 11 3.5-1.2 6.5-5 6.5-11\"/>",
  "sesame": "<path d=\"M7 4c1.6 1.2 2 3.3.4 5.2C5.6 7.6 5.5 5.4 7 4z\"/><path d=\"M16 6c1.6 1.2 2 3.3.4 5.2-1.8-1.6-1.9-3.8-.4-5.2z\"/><path d=\"M10.5 12c1.6 1.2 2 3.3.4 5.2-1.8-1.6-1.9-3.8-.4-5.2z\"/><path d=\"M5 15c1.6 1.2 2 3.3.4 5.2C3.6 18.6 3.5 16.4 5 15z\"/><path d=\"M17.5 15.5c1.6 1.2 2 3.3.4 5.2-1.8-1.6-1.9-3.8-.4-5.2z\"/>",
  "milk": "<path d=\"M7 7.5 9 3h6l2 4.5V20a1 1 0 0 1-1 1H8a1 1 0 0 1-1-1z\"/><path d=\"M7 7.5h10\"/><path d=\"M12 11.5c-1.2 1.6-2 2.8-2 3.8a2 2 0 0 0 4 0c0-1-.8-2.2-2-3.8z\"/>",
  "sugar": "<rect x=\"3.5\" y=\"11\" width=\"8.5\" height=\"8.5\" rx=\"1.5\"/><rect x=\"12\" y=\"7\" width=\"8.5\" height=\"8.5\" rx=\"1.5\"/><path d=\"M6.5 4v3M5 5.5h3\"/>",
  "spices": "<ellipse cx=\"12\" cy=\"6.8\" rx=\"2\" ry=\"3.8\" transform=\"rotate(0 12 12)\"/><ellipse cx=\"12\" cy=\"6.8\" rx=\"2\" ry=\"3.8\" transform=\"rotate(60 12 12)\"/><ellipse cx=\"12\" cy=\"6.8\" rx=\"2\" ry=\"3.8\" transform=\"rotate(120 12 12)\"/><ellipse cx=\"12\" cy=\"6.8\" rx=\"2\" ry=\"3.8\" transform=\"rotate(180 12 12)\"/><ellipse cx=\"12\" cy=\"6.8\" rx=\"2\" ry=\"3.8\" transform=\"rotate(240 12 12)\"/><ellipse cx=\"12\" cy=\"6.8\" rx=\"2\" ry=\"3.8\" transform=\"rotate(300 12 12)\"/><circle cx=\"12\" cy=\"12\" r=\"1.3\"/>",
  "oil": "<path d=\"M10 2.5h4V5l2 3v12a2 2 0 0 1-2 2h-4a2 2 0 0 1-2-2V8l2-3z\"/><path d=\"M12 12c-1.3 1.7-2 2.8-2 3.8a2 2 0 0 0 4 0c0-1-.7-2.1-2-3.8z\"/>",
  "sauce": "<path d=\"M8 11c0-2 1.3-3.5 4-3.5s4 1.5 4 3.5v9a1 1 0 0 1-1 1H9a1 1 0 0 1-1-1z\"/><path d=\"M10 7.5V4.5h4v3M14 5.2l4-1.7\"/><path d=\"M8 14h8\"/>",
  "curry": "<path d=\"M3 12h18a9 9 0 0 1-18 0z\"/><path d=\"M6.5 15c1.8-1 3.7 1 5.5 0s3.7-1 5.5 0\"/><path d=\"M9 8.5c-1-1 1-2 0-3M13 8.5c-1-1 1-2 0-3\"/>",
  "jelly": "<path d=\"M5 18c0-6 3-11 7-11s7 5 7 11z\"/><path d=\"M3 18h18\"/><path d=\"M8.5 18c0-4 1.2-7 3.5-9\"/><path d=\"M3.2 11l1.8 1M20.8 11 19 12M12 4.5V3\"/>"
};

export function icon(name, size = 24) {
  const body = ICONS[name];
  if (!body) return '';
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${body}</svg>`;
}
