import { applyD1Migrations } from "cloudflare:test";
import { env } from "cloudflare:workers";
import { vi } from "vitest";

// shortcut: Vitest 5 calls disable() after each mock factory and workerd throws "not implemented".
// @cloudflare/vitest-plugin 1.7.0 carries this same patch; delete it when that pin moves.
// Hoisted because importing "cloudflare:test" already loads the Worker and runs the factories.
await vi.hoisted(async () => {
  const { AsyncLocalStorage } = await import("node:async_hooks");
  const originalDisable = AsyncLocalStorage.prototype.disable;
  AsyncLocalStorage.prototype.disable = function disable() {
    if (this.getStore() !== undefined) originalDisable.call(this);
  };
});

vi.mock("@/server/clerk-profile", () => ({
  readClerkProfile: vi.fn(async () => null),
}));

vi.mock("@/server/mux", async () => {
  const { fakeMux } = await import("./fake-mux");
  return { getMuxGateway: () => fakeMux };
});

await applyD1Migrations(env.DB, env.TEST_MIGRATIONS);
