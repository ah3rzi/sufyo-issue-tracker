"use client";
import { PropsWithChildren } from "react";
import {
  QueryClient,
  QueryClientProvider as ReactClientProvider,
} from "@tanstack/react-query";

const queryCliet = new QueryClient();

const QueryClientProvider = ({ children }: PropsWithChildren) => {
  return (
    <ReactClientProvider client={queryCliet}>{children}</ReactClientProvider>
  );
};

export default QueryClientProvider;
