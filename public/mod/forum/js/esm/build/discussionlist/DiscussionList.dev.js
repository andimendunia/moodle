var __defProp = Object.defineProperty;
var __name = (target, value) => __defProp(target, "name", { value, configurable: true });
import { jsxDEV } from "react/jsx-dev-runtime";
/**
 * Root React component for the forum discussion list.
 *
 * Mounted from mod/forum/view.php via
 * html_writer::react_component('@moodle/lms/mod_forum/discussionlist/DiscussionList', $props).
 *
 * @module     mod_forum/discussionlist/DiscussionList
 * @copyright  2026 Andi Permana <andi.permana@moodle.com>
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
import { useDiscussionList } from "@moodle/lms/mod_forum/discussionlist/useDiscussionList";
import DiscussionCard from "@moodle/lms/mod_forum/discussionlist/components/DiscussionCard";
import EmptyState from "@moodle/lms/mod_forum/discussionlist/components/EmptyState";
import ErrorState from "@moodle/lms/mod_forum/discussionlist/components/ErrorState";
import ListHeader from "@moodle/lms/mod_forum/discussionlist/components/ListHeader";
import LoadingState from "@moodle/lms/mod_forum/discussionlist/components/LoadingState";
import Notices from "@moodle/lms/mod_forum/discussionlist/components/Notices";
function DiscussionList({ forumId, sortOrder, page, perPage, groupId }) {
  const initialQuery = { sortOrder, page, perPage };
  if (groupId > 0) {
    initialQuery.groupId = groupId;
  }
  const { error, items, data } = useDiscussionList(forumId, initialQuery);
  if (error) {
    return /* @__PURE__ */ jsxDEV("div", { className: "mod_forum-discussionlist", children: /* @__PURE__ */ jsxDEV(ErrorState, {}, void 0, false, {
      fileName: "public/mod/forum/js/esm/src/discussionlist/DiscussionList.tsx",
      lineNumber: 89,
      columnNumber: 17
    }, this) }, void 0, false, {
      fileName: "public/mod/forum/js/esm/src/discussionlist/DiscussionList.tsx",
      lineNumber: 88,
      columnNumber: 13
    }, this);
  }
  if (!data) {
    return /* @__PURE__ */ jsxDEV("div", { className: "mod_forum-discussionlist", children: /* @__PURE__ */ jsxDEV(LoadingState, {}, void 0, false, {
      fileName: "public/mod/forum/js/esm/src/discussionlist/DiscussionList.tsx",
      lineNumber: 97,
      columnNumber: 17
    }, this) }, void 0, false, {
      fileName: "public/mod/forum/js/esm/src/discussionlist/DiscussionList.tsx",
      lineNumber: 96,
      columnNumber: 13
    }, this);
  }
  const tracked = data.forum.userstate.tracked === 1;
  return /* @__PURE__ */ jsxDEV("div", { className: "mod_forum-discussionlist", children: [
    /* @__PURE__ */ jsxDEV(Notices, { notices: data.notices }, void 0, false, {
      fileName: "public/mod/forum/js/esm/src/discussionlist/DiscussionList.tsx",
      lineNumber: 106,
      columnNumber: 13
    }, this),
    items.length === 0 && /* @__PURE__ */ jsxDEV(EmptyState, {}, void 0, false, {
      fileName: "public/mod/forum/js/esm/src/discussionlist/DiscussionList.tsx",
      lineNumber: 107,
      columnNumber: 36
    }, this),
    items.length > 0 && /* @__PURE__ */ jsxDEV("div", { className: "mod_forum-discussionlist-container", children: [
      /* @__PURE__ */ jsxDEV(ListHeader, {}, void 0, false, {
        fileName: "public/mod/forum/js/esm/src/discussionlist/DiscussionList.tsx",
        lineNumber: 110,
        columnNumber: 21
      }, this),
      /* @__PURE__ */ jsxDEV("ul", { className: "mod_forum-discussionlist-items", role: "list", children: items.map((summary) => /* @__PURE__ */ jsxDEV("li", { className: "mod_forum-discussionlist-item", children: /* @__PURE__ */ jsxDEV(DiscussionCard, { summary, tracked }, void 0, false, {
        fileName: "public/mod/forum/js/esm/src/discussionlist/DiscussionList.tsx",
        lineNumber: 115,
        columnNumber: 33
      }, this) }, summary.id, false, {
        fileName: "public/mod/forum/js/esm/src/discussionlist/DiscussionList.tsx",
        lineNumber: 114,
        columnNumber: 29
      }, this)) }, void 0, false, {
        fileName: "public/mod/forum/js/esm/src/discussionlist/DiscussionList.tsx",
        lineNumber: 112,
        columnNumber: 21
      }, this)
    ] }, void 0, true, {
      fileName: "public/mod/forum/js/esm/src/discussionlist/DiscussionList.tsx",
      lineNumber: 109,
      columnNumber: 17
    }, this)
  ] }, void 0, true, {
    fileName: "public/mod/forum/js/esm/src/discussionlist/DiscussionList.tsx",
    lineNumber: 105,
    columnNumber: 9
  }, this);
}
__name(DiscussionList, "DiscussionList");
export {
  DiscussionList as default
};
//# sourceMappingURL=DiscussionList.dev.js.map
