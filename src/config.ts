/*
  Vinod Electrical Services — Shahdol, Madhya Pradesh
  CENTRAL CONTACT CONFIGURATION
*/

export interface RKVConfig {
  electricianDisplayName: string;
  electricianPhone: string;
  electricianWhatsApp: string;
  coordinatorDisplayName: string;
  coordinatorPhone: string;
  coordinatorWhatsApp: string;
  businessEmail: string;
  instagramUrl: string;
  linkedinUrl: string;
  serviceArea: string;
  emailFormEndpoint: string;
}

declare global {
  interface Window {
    RKV_CONFIG?: Partial<RKVConfig>;
  }
}

const defaultConfig: RKVConfig = {
  electricianDisplayName: "Vinod Kumar Vishwakarma",
  electricianPhone: "9752399005",
  electricianWhatsApp: "9752399005",
  coordinatorDisplayName: "Vinod Kumar Vishwakarma",
  coordinatorPhone: "9752399005",
  coordinatorWhatsApp: "9752399005",
  businessEmail: "",
  instagramUrl: "https://www.instagram.com/vinod_kumar_vishwakarma_sdl/",
  linkedinUrl: "",
  serviceArea: "Shahdol, Madhya Pradesh and nearby areas",
  emailFormEndpoint: ""
};

const runtimeConfig = typeof window !== 'undefined' ? window.RKV_CONFIG : undefined;

export const config: RKVConfig = {
  ...defaultConfig,
  ...(runtimeConfig || {}),
  // An empty serviceArea in the runtime file should not erase the default.
  serviceArea: runtimeConfig?.serviceArea?.trim() || defaultConfig.serviceArea
};
