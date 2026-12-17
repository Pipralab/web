// Run: node --test lib/
import { test } from "node:test";
import assert from "node:assert/strict";
import { timeline } from "./scroll.ts";
import { validate } from "./inquiry.ts";

test("scroll timeline holds a chapter, then blends while the next slides in", () => {
  const vh = 1000, tops = [0, 2000, 3000], heights = [2000, 1000, 1500];
  assert.equal(timeline(tops, heights, 0, vh).t, 0);
  assert.equal(timeline(tops, heights, 900, vh).t, 0); // still holding chapter 0
  assert.equal(timeline(tops, heights, 1500, vh).t, 0.5); // halfway through the hand-off
  assert.equal(timeline(tops, heights, 1500, vh).edge, 0.5); // next section's top edge mid-screen
  assert.equal(timeline(tops, heights, 2000, vh).t, 1);
  assert.equal(timeline(tops, heights, 9999, vh).t, 2); // clamps at the last chapter
  assert.equal(timeline(tops, heights, 500, vh).local[0], 0.5);
});

test("inquiry validation rejects junk and bots, keeps known services only", () => {
  const ok = validate({ name: " Ada ", email: "ada@example.com", message: "We need an agent for our support queue.", services: ["AI Agents", "<script>"], budget: "nope" });
  assert.ok(ok.ok);
  if (ok.ok) {
    assert.equal(ok.data.name, "Ada");
    assert.deepEqual(ok.data.services, ["AI Agents"]);
    assert.equal(ok.data.budget, "");
  }
  const bad = validate({ name: "", email: "x@", message: "hi" });
  assert.ok(!bad.ok && bad.errors.name && bad.errors.email && bad.errors.message);
  assert.ok(!validate({ name: "Bot", email: "b@b.co", message: "x".repeat(30), website: "spam.example" }).ok);
  assert.ok(!validate(null).ok);
});
