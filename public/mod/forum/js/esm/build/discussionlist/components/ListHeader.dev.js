var __defProp = Object.defineProperty;
var __name = (target, value) => __defProp(target, "name", { value, configurable: true });
import { jsxDEV } from "react/jsx-dev-runtime";
/**
 * The header row at the top of the forum discussion list.
 *
 * The header holds the list controls in a start area and an end area. Both areas are always rendered, even
 * when empty, so the end area stays on the right when the start area has nothing to show.
 *
 * @module     mod_forum/discussionlist/components/ListHeader
 * @copyright  2026 Muhammad Arnaldo <muhammad.arnaldo@moodle.com>
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
function ListHeader({ start, end }) {
  return /* @__PURE__ */ jsxDEV("div", { className: "mod_forum-discussionlist-header", children: [
    /* @__PURE__ */ jsxDEV("div", { className: "mod_forum-discussionlist-header-start", children: start }, void 0, false, {
      fileName: "public/mod/forum/js/esm/src/discussionlist/components/ListHeader.tsx",
      lineNumber: 47,
      columnNumber: 13
    }, this),
    /* @__PURE__ */ jsxDEV("div", { className: "mod_forum-discussionlist-header-end", children: end }, void 0, false, {
      fileName: "public/mod/forum/js/esm/src/discussionlist/components/ListHeader.tsx",
      lineNumber: 48,
      columnNumber: 13
    }, this)
  ] }, void 0, true, {
    fileName: "public/mod/forum/js/esm/src/discussionlist/components/ListHeader.tsx",
    lineNumber: 46,
    columnNumber: 9
  }, this);
}
__name(ListHeader, "ListHeader");
export {
  ListHeader as default
};
//# sourceMappingURL=ListHeader.dev.js.map
