import test from "node:test";
import assert from "node:assert/strict";
import {
  assertChatEvent,
  assertChatEvents,
  assertChatSessionState,
  assertChatEventIndex,
} from "../lib/chat/action-validation.ts";
import {
  assertChatMessageLength,
  getChatMessageLength,
  MAX_CHAT_MESSAGE_CHARS,
} from "../lib/chat/limits.ts";

test("chat event validation rejects malformed and oversized events", () => {
  assert.throws(() => assertChatEvent(null), /objects/);
  assert.throws(() => assertChatEvent({ type: "" }), /non-empty type/);
  assert.throws(() => assertChatEvent({ type: "delta", payload: "x".repeat(65 * 1024) }), /too large/);
  assert.doesNotThrow(() => assertChatEvent({ type: "delta", text: "hello" }));
});

test("chat event batches enforce count and aggregate byte limits", () => {
  assert.throws(() => assertChatEvents(Array.from({ length: 1001 }, () => ({ type: "delta" }))), /1000/);
  const oversizedBatch = Array.from({ length: 12 }, (_, index) => ({
    type: "delta",
    index,
    text: "x".repeat(60 * 1024),
  }));
  assert.throws(() => assertChatEvents(oversizedBatch), /batch payload is too large/);
  assert.doesNotThrow(() => assertChatEvents([{ type: "delta" }, { type: "finish" }]));
});

test("session state must be a JSON object within the byte limit", () => {
  assert.throws(() => assertChatSessionState(null), /must be an object/);
  assert.throws(() => assertChatSessionState({ data: "x".repeat(129 * 1024) }), /too large/);
  assert.doesNotThrow(() => assertChatSessionState({ phase: "idle", data: [] }));
});

test("event index must be a non-negative safe integer", () => {
  assert.throws(() => assertChatEventIndex(-1), /non-negative/);
  assert.throws(() => assertChatEventIndex(1.5), /non-negative/);
  assert.throws(() => assertChatEventIndex(Number.MAX_SAFE_INTEGER + 1), /non-negative/);
  assert.doesNotThrow(() => assertChatEventIndex(0));
});

test("chat message limits count Unicode code points, not UTF-16 code units", () => {
  assert.equal(getChatMessageLength("A😀"), 2);
  assert.doesNotThrow(() => assertChatMessageLength("😀".repeat(MAX_CHAT_MESSAGE_CHARS)));
  assert.throws(() => assertChatMessageLength("😀".repeat(MAX_CHAT_MESSAGE_CHARS + 1)), /8,?000/);
});
