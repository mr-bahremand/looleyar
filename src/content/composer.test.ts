import assert from "node:assert/strict";
import test from "node:test";
import {
  allLocalServices,
  cities,
  composeAllLocal,
  localServicePaths,
  services,
} from "./composer";

test("composer builds exactly 154 city x service landings", () => {
  assert.equal(cities.length, 14);
  assert.equal(services.length, 11);
  assert.equal(composeAllLocal(cities, services).length, 154);
});

test("every landing has a unique /city/service path", () => {
  const landings = allLocalServices();
  const paths = landings.map((landing) => landing.path);

  assert.equal(new Set(paths).size, paths.length);
  assert.deepEqual(paths, localServicePaths().map(({ city, service }) => `/${city}/${service}`));
});

test("every landing path and heading matches its city and service", () => {
  for (const landing of allLocalServices()) {
    const expectedPath = `/${landing.city.slug}/${landing.service.slug}`;
    assert.equal(landing.path, expectedPath);
    assert.match(landing.path, /^\/[a-z0-9-]+\/[a-z0-9-]+$/);
    assert.ok(landing.h1.includes(landing.city.name));
    assert.ok(landing.metaTitle.includes(landing.city.name));
  }
});
