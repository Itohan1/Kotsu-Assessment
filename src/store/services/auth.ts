import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { API_URL } from "@/constants";
import type {
  AuthResponse,
  EmailCheckRequest,
  EmailCheckResponse,
  LoginRequest,
  LogoutResponse,
  MeResponse,
  SetPinRequest,
} from "@/types/auth.types";
import type { RootState } from "../store";

export const authApi = createApi({
  reducerPath: "authApi",
  baseQuery: fetchBaseQuery({
    baseUrl: API_URL,
    prepareHeaders: (headers, { getState }) => {
      const token = (getState() as RootState).auth.token;
      if (token) headers.set("Authorization", `Bearer ${token}`);
      return headers;
    },
  }),
  endpoints: (builder) => ({
    checkEmail: builder.mutation<EmailCheckResponse, EmailCheckRequest>({
      query: (body) => ({ url: "/auth/email", method: "POST", body }),
    }),
    login: builder.mutation<AuthResponse, LoginRequest>({
      query: (body) => ({ url: "/auth/login", method: "POST", body }),
    }),
    setPin: builder.mutation<AuthResponse, SetPinRequest>({
      query: (body) => ({ url: "/auth/set-pin", method: "POST", body }),
    }),
    getMe: builder.query<MeResponse, void>({
      query: () => ({ url: "/me", method: "GET" }),
    }),
    logout: builder.mutation<LogoutResponse, void>({
      query: () => ({ url: "/auth/logout", method: "POST" }),
    }),
  }),
});

export const {
  useCheckEmailMutation,
  useLoginMutation,
  useSetPinMutation,
  useGetMeQuery,
  useLazyGetMeQuery,
  useLogoutMutation,
} = authApi;
