import assert from "node:assert/strict";
import test from "node:test";
import {
  adminPeopleUrl,
  filterAdminRows,
  parseAdminRowFilter,
} from "./admin-display.ts";
import type { AdminListRow } from "./admin-display.ts";

const kin: AdminListRow = {
  id: 1,
  type: "cherryKin",
  fullName: "Candee Arant",
  birthday: "Dec 14, 1975",
  deathday: "Mar 2, 2008",
  parentName: "Virginia Cherry",
  phoneNumber: "(703) 555-1234",
  spouseName: "",
};
const spouse: AdminListRow = {
  id: 1,
  type: "spouse",
  fullName: "Herschel Smith",
  birthday: "Jan 3, 1970",
  deathday: "Feb 4, 2009",
  parentName: "",
  phoneNumber: "",
  spouseName: "Candee Arant",
};
const ancestor: AdminListRow = {
  id: 1,
  type: "ancestor",
  fullName: "Ada Elder",
  birthday: "Sep 10, 1900",
  deathday: "Sep 10, 1990",
  parentName: "",
  phoneNumber: "",
  spouseName: "Sam Elder",
};
const rows = [kin, spouse, ancestor];

test("All is the default and each type combines with trimmed case-insensitive search", () => {
  for (const value of [null, undefined, "", "invalid", ["spouse"]])
    assert.equal(parseAdminRowFilter(value), "all");
  assert.deepEqual(filterAdminRows(rows, "", "all"), rows);
  assert.deepEqual(filterAdminRows(rows, "", "cherryKin"), [kin]);
  assert.deepEqual(filterAdminRows(rows, "", "spouse"), [spouse]);
  assert.equal(parseAdminRowFilter("ancestor"), "ancestor");
  assert.deepEqual(filterAdminRows(rows, "", "ancestor"), [ancestor]);
  assert.deepEqual(filterAdminRows(rows, "  SAM  ", "ancestor"), [ancestor]);
  assert.deepEqual(filterAdminRows(rows, "Ada", "spouse"), []);
  assert.deepEqual(filterAdminRows(rows, "  ARANT  ", "spouse"), [spouse]);
  assert.deepEqual(filterAdminRows(rows, "Herschel", "cherryKin"), []);
});

test("every displayed field is searchable", () => {
  for (const row of rows) {
    for (const value of [
      row.fullName,
      row.birthday,
      row.deathday,
      row.parentName,
      row.phoneNumber,
      row.spouseName,
    ].filter(Boolean)) {
      assert.ok(filterAdminRows(rows, value, row.type).includes(row), value);
    }
  }
});

test("admin navigation preserves both filters and safely encodes search text", () => {
  assert.equal(
    adminPeopleUrl("/admin/partners/1/edit", "Arant & Cherry", "spouse"),
    "/admin/partners/1/edit?search=Arant+%26+Cherry&type=spouse",
  );
  assert.equal(adminPeopleUrl("/admin/people", "", "all"), "/admin/people");
  assert.equal(
    adminPeopleUrl("/admin/ancestors/1/edit", "Ada & Sam", "ancestor", true),
    "/admin/ancestors/1/edit?search=Ada+%26+Sam&ancestors=true&type=ancestor",
  );
});

test("ancestor controls persist independently of the selected type", () => {
  assert.equal(
    adminPeopleUrl("/admin/people", "", "all", true),
    "/admin/people?ancestors=true",
  );
  assert.equal(
    adminPeopleUrl("/admin/people", "", "ancestor"),
    "/admin/people",
  );
});
