import { beforeEach, expect, it, vi } from "vitest";

const add = vi.fn();
const prisma = {
  instagramAccount: { findMany: vi.fn() },
  webhookEvent: { create: vi.fn(), update: vi.fn() },
  dmLog: { findMany: vi.fn() },
};
vi.mock("@/lib/db/client", () => ({ prisma }));
vi.mock("@/lib/queue/client", () => ({
  getDMQueue: () => ({ add }),
  MESSAGE_JOB_NAME: "process-message",
  POSTBACK_JOB_NAME: "process-postback",
}));

const { processInstagramWebhook } = await import("@/lib/queue/process-webhook");

const dm = (text: string) => ({
  object: "instagram",
  entry: [{ id: "ig1", time: 1, messaging: [{ sender: { id: "u1" }, recipient: { id: "ig1" }, timestamp: 1, message: { mid: "m1", text } }] }],
});

beforeEach(() => {
  vi.clearAllMocks();
  prisma.instagramAccount.findMany.mockResolvedValue([{ id: "acc", instagramId: "ig1", workspaceId: "w" }]);
  prisma.webhookEvent.create.mockResolvedValue({ id: "ev" });
});

it("treats a typed reply to a follow prompt as a follow re-check", async () => {
  prisma.dmLog.findMany.mockResolvedValue([{ automationId: "a1" }]);
  await processInstagramWebhook({ payload: dm("segui") as never, provider: "META" });
  expect(add).toHaveBeenCalledWith(
    "process-postback",
    expect.objectContaining({ userId: "u1", payload: "followcheck:a1", fallback: true }),
    expect.anything()
  );
});

it("does nothing extra for someone who never got a follow prompt", async () => {
  prisma.dmLog.findMany.mockResolvedValue([]);
  await processInstagramWebhook({ payload: dm("oi") as never, provider: "META" });
  expect(add.mock.calls.filter((c) => c[0] === "process-postback")).toHaveLength(0);
});
