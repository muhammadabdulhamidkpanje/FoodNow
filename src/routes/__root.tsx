
import { TanStackDevtools } from "@tanstack/react-devtools";
import { Outlet, createRootRouteWithContext } from "@tanstack/react-router";
import { TanStackRouterDevtoolsPanel } from "@tanstack/react-router-devtools";
import { useState } from "react";

import Header from "../components/header/Header";
import TanStackQueryDevtools from "../integrations/tanstack-query/devtools";

import type { QueryClient } from "@tanstack/react-query";



import { AppLoader } from "@/components/loaders/loaders";

interface MyRouterContext {
  queryClient: QueryClient;
}

function RootComponent() {
  const [isAppLoading, setIsAppLoading] = useState<boolean>(true);

  if (isAppLoading) {
    return <AppLoader onLoadComplete={() => setIsAppLoading(false)} />;
  }

  return (
    <>
      <Header />
      <Outlet />
      <TanStackDevtools
        config={{
          position: "bottom-right",
        }}
        plugins={[
          {
            name: "Tanstack Router",
            render: <TanStackRouterDevtoolsPanel />,
          },
          TanStackQueryDevtools,
        ]}
      />
    </>
  );
}

export const Route = createRootRouteWithContext<MyRouterContext>()({
  component: RootComponent,
});