import test from "node:test";
import assert from "node:assert/strict";
import { mediaLink } from "../src/lib/media-links.mjs";
test("only clean HTTPS links or explicit loopback development URLs are accepted", () => {
  assert.equal(mediaLink("https://media.example.com/"), "https://media.example.com/");
  assert.equal(mediaLink("http://localhost:5175"), "http://localhost:5175/");
  assert.equal(mediaLink("http://127.0.0.1:5175"), "http://127.0.0.1:5175/");
  for (const value of [undefined, "", "javascript:alert(1)", "//example.com", "http://example.com", "https://user:pass@example.com", "https://example.com/?token=x", "https://example.com/#token", "http://localhost.evil.example:5175"]) {
    assert.equal(mediaLink(value), null);
  }
});
