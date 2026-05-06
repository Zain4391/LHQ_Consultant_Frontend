export const ENDPOINTS = {
  auth: {
    register: "/auth/register",
    login: "/auth/login",
    refresh: "/auth/refresh",
    logout: "/auth/logout",
    forgotPassword: "/auth/forgot-password",
  },
  users: {
    base: "/users",
    byId: (id: string) => `/users/${id}`,
  },
  lawyers: {
    base: "/lawyers",
    byId: (id: string) => `/lawyers/${id}`,
    specialties: "/specialties",
  },
  bookings: {
    base: "/bookings",
    byId: (id: string) => `/bookings/${id}`,
    status: (id: string) => `/bookings/${id}/status`,
    consent: (id: string) => `/bookings/${id}/consent`,
  },
  availability: {
    templates: "/availability-templates",
    templateById: (id: string) => `/availability-templates/${id}`,
    timeSlots: "/time-slots",
    slotById: (id: string) => `/time-slots/${id}`,
  },
  cases: {
    base: "/cases",
    byId: (id: string) => `/cases/${id}`,
    status: (id: string) => `/cases/${id}/status`,
    clientLawyer: "/client-lawyer",
    clientLawyerStatus: (id: string) => `/client-lawyer/${id}/status`,
  },
  reviews: {
    base: "/reviews",
    byId: (id: string) => `/reviews/${id}`,
  },
  admin: {
    generateSlots: "/admin/slots/generate",
  },
} as const;
