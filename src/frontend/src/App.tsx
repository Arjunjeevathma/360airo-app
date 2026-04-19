import { useInternetIdentity } from "@caffeineai/core-infrastructure";
import { RouterProvider } from "@tanstack/react-router";
import { router } from "./router";

export default function App() {
  const { isAuthenticated, isInitializing } = useInternetIdentity();
  return (
    <RouterProvider
      router={router}
      context={{ isAuthenticated, isInitializing }}
    />
  );
}
