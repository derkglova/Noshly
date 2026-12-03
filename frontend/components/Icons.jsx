import { ICONS } from "../ingredientIcons.js";

// Line icons from the Jom Bina design (24x24, stroke = currentColor unless given).
function Svg({ size = 20, width = 2, stroke = "currentColor", children }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={stroke} strokeWidth={width}
      strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {children}
    </svg>
  );
}

export const BackIcon = () => <Svg size={18} width={2.4}><path d="M15 5l-7 7 7 7" /></Svg>;
export const CloseIcon = () => <Svg size={18} width={2.4}><path d="M6 6l12 12M18 6L6 18" /></Svg>;
export const CheckIcon = ({ size = 14, width = 3, stroke }) => <Svg size={size} width={width} stroke={stroke}><path d="M5 12l5 5 9-10" /></Svg>;
export const FlashIcon = () => <Svg size={18} width={2.2}><path d="M13 2L4 14h7l-1 8 9-12h-7z" /></Svg>;
export const GalleryIcon = () => <Svg size={22}><rect x="3" y="4" width="18" height="16" rx="3" /><circle cx="9" cy="10" r="2" /><path d="M21 16l-5-5-9 9" /></Svg>;
export const CameraIcon = ({ size = 20 }) => <Svg size={size} width={2.2}><path d="M4 8h3l2-3h6l2 3h3v11H4z" /><circle cx="12" cy="13" r="3.5" /></Svg>;
export const SpeakerIcon = () => <Svg size={18} width={2.4}><path d="M11 5L6 9H3v6h3l5 4z" /><path className="wave1" d="M15.5 8.5a5 5 0 0 1 0 7" /><path className="wave2" d="M18.5 5.5a9 9 0 0 1 0 13" /></Svg>;
export const ChilliIcon = ({ size = 20, stroke }) => <Svg size={size} stroke={stroke}><path d="M14 3c0 2 1 3 3 3" /><path d="M17 6c2 4-1 13-11 14 4-3 6-7 6-11 0-2 2-4 5-3z" /></Svg>;
export const NoChilliIcon = () => <Svg><circle cx="12" cy="12" r="9" /><path d="M5.6 5.6l12.8 12.8" /></Svg>;

export const GearIcon = () => (
  <Svg size={22}>
    <path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z" />
    <circle cx="12" cy="12" r="3" />
  </Svg>
);

// Yellow warning triangle: "Before you eat" warnings and the badge on allergen ingredients.
export const WarnIcon = ({ size = 36 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
    <path d="M10.3 3.6a2 2 0 0 1 3.4 0l8.4 14.6a2 2 0 0 1-1.7 3H3.6a2 2 0 0 1-1.7-3z" fill="#FACC15" stroke="#111111" strokeLinejoin="round" strokeWidth="1.6" />
    <path d="M12 9v5" stroke="#111111" strokeLinecap="round" strokeWidth="2.6" />
    <circle cx="12" cy="17.4" r="1.5" fill="#111111" />
  </svg>
);
export const ShieldIcon = ({ stroke }) => <Svg width={2.4} stroke={stroke}><path d="M12 3l7 3v5c0 5-3 8.5-7 10-4-1.5-7-5-7-10V6z" /><path d="M8.5 12l2.5 2.5 4.5-5" /></Svg>;

// "Can't detect" tips
export const CloserIcon = () => <Svg size={22} stroke="#111111"><path d="M4 9V5h4M20 9V5h-4M4 15v4h4M20 15v4h-4" /><circle cx="12" cy="12" r="3" /></Svg>;
export const LightIcon = () => <Svg size={22} stroke="#111111"><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" /></Svg>;
export const OneFoodIcon = () => <Svg size={22} stroke="#111111"><rect x="4" y="4" width="16" height="16" rx="4" /><path d="M12 9v6" /></Svg>;

// Ingredient icons from ingredient-icons/ (37 names, see ingredientIcons.js). Unknown name → leaf.
// The markup comes from our own static file, not from the model, so innerHTML is safe here.
export function FoodIcon({ name, stroke = "currentColor", size = 22 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={stroke} strokeWidth="2"
      strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"
      dangerouslySetInnerHTML={{ __html: ICONS[name] ?? ICONS.leaf }} />
  );
}
