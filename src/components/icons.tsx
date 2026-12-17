const base = { viewBox: "0 0 24 24", "aria-hidden": true, focusable: false, className: "h-6 w-6" } as const;
const line = { ...base, fill: "none", stroke: "currentColor", strokeWidth: 2.4, strokeLinecap: "round", strokeLinejoin: "round" } as const;
export const MenuIcon = () => <svg {...line}><path d="M4 7h16M4 12h16M4 17h16" /></svg>;
export const CloseIcon = () => <svg {...line}><path d="M6 6l12 12M18 6L6 18" /></svg>;
export const UpIcon = () => <svg {...line}><path d="M12 19V5M5 12l7-7 7 7" /></svg>;
export const CheckIcon = () => <svg {...line} className="h-5 w-5 shrink-0"><path d="M5 12.5l4.5 4.5L19 7" /></svg>;
export const WhatsAppIcon = () => (
  <svg {...base} className="h-7 w-7" fill="currentColor">
    <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2c-1.5 0-3-.4-4.2-1.2l-.3-.2-3 .8.8-2.900-.2-.3A8.200 8.200 0 1 1 12 20.200zm4.500-6.100c-.2-.1-1.500-.7-1.700-.8-.2-.1-.4-.1-.6.100l-.8 1c-.1.200-.3.200-.5.100-.7-.3-1.400-.7-2-1.300-.5-.5-1-1.100-1.300-1.700-.1-.2 0-.4.100-.5l.400-.5.300-.4v-.4l-.8-1.800c-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.4.100-.7.300-.6.600-.9 1.400-.9 2.200 0 .9.300 1.800.900 2.600 1.100 1.700 2.600 3 4.500 3.800 1.700.7 2.300.7 3.100.6.500-.1 1.500-.6 1.700-1.200.2-.6.200-1.100.1-1.200 0-.1-.2-.2-.5-.3z" />
  </svg>
);
