/*
  Vinod Electrical Services — Shahdol, Madhya Pradesh
  CENTRAL CONTACT CONFIGURATION
*/

export interface VKVConfig {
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
    VKV_CONFIG?: Partial<VKVConfig>;
  }
}

const defaultConfig: VKVConfig = {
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

export const config: VKVConfig = {
  ...defaultConfig,
  ...(typeof window !== 'undefined' ? window.VKV_CONFIG : {})
};
