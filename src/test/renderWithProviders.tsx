import type { ReactElement } from "react";
import { render } from "@testing-library/react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { MemoryRouter } from "react-router-dom";

export function renderWithProviders(ui: ReactElement) {
  // A fresh QueryClient per render — so cached results from one test
  // never leak into the next one.
  const queryClient = new QueryClient({
    defaultOptions: {
      queries: {
        retry: false, // don't retry failed queries in tests — makes error tests slow/flaky otherwise
      },
    },
  });

  return render(
    <QueryClientProvider client={queryClient}>
      <MemoryRouter>{ui}</MemoryRouter>
    </QueryClientProvider>,
  );
}
