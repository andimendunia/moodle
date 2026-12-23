var __defProp = Object.defineProperty;
var __name = (target, value) => __defProp(target, "name", { value, configurable: true });
import { jsxDEV } from "react/jsx-dev-runtime";
/**
 * The star, bell and kebab menu in the top row of a discussion card.
 *
 * @module     mod_forum/discussionlist/components/DiscussionActions
 * @copyright  2026 Andi Permana <andi.permana@moodle.com>
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
import {
  useCallback,
  useEffect,
  useMemo,
  useState,
  useSyncExternalStore
} from "react";
import {
  Dropdown,
  DropdownItemAction,
  FavouriteButton
} from "@moodlehq/design-system";
import { getStrings } from "@moodle/lms/core/stringUtils";
import SubscribeButton from "@moodle/lms/mod_forum/SubscribeButton";
const STRINGS = [
  { key: "actions", component: "core" },
  { key: "addtofavourites", component: "mod_forum" },
  { key: "removefromfavourites", component: "mod_forum" },
  { key: "subscribediscussion", component: "mod_forum" },
  { key: "unsubscribediscussion", component: "mod_forum" },
  { key: "pindiscussion", component: "mod_forum" },
  { key: "unpindiscussion", component: "mod_forum" },
  { key: "lockdiscussion", component: "mod_forum" },
  { key: "unlockdiscussion", component: "mod_forum" }
];
const useCompact = /* @__PURE__ */ __name(() => {
  const mediaQueryList = useMemo(() => globalThis.matchMedia("(max-width: 575.98px)"), []);
  const subscribe = useCallback((onStoreChange) => {
    mediaQueryList.addEventListener("change", onStoreChange);
    return () => {
      mediaQueryList.removeEventListener("change", onStoreChange);
    };
  }, [mediaQueryList]);
  return useSyncExternalStore(subscribe, () => mediaQueryList.matches);
}, "useCompact");
function DiscussionActions({ discussion }) {
  const compact = useCompact();
  const [labels, setLabels] = useState(null);
  const { capabilities, userstate, pinned, locked, istimelocked } = discussion;
  const showStar = capabilities.favourite;
  const showBell = capabilities.subscribe;
  const showPin = capabilities.pin;
  const showLock = capabilities.manage && !istimelocked;
  const show = showStar || showBell || showPin || showLock;
  useEffect(() => {
    if (!show) {
      return void 0;
    }
    let cancelled = false;
    void getStrings(STRINGS).then((strings) => {
      if (!cancelled) {
        setLabels(strings);
      }
      return void 0;
    });
    return () => {
      cancelled = true;
    };
  }, [show]);
  if (!show || labels === null) {
    return null;
  }
  const [actions, star, unstar, subscribe, unsubscribe, pin, unpin, lock, unlock] = labels;
  const menuStar = showStar && compact;
  const menuBell = showBell && compact;
  const icon = /* @__PURE__ */ __name((active, name) => /* @__PURE__ */ jsxDEV("i", { className: `fa-${active ? "solid" : "regular"} fa-${name}`, "aria-hidden": "true" }, void 0, false, {
    fileName: "public/mod/forum/js/esm/src/discussionlist/components/DiscussionActions.tsx",
    lineNumber: 126,
    columnNumber: 9
  }, this), "icon");
  return /* @__PURE__ */ jsxDEV("div", { className: "mod_forum-discussionactions", children: [
    showStar && !compact && /* @__PURE__ */ jsxDEV(FavouriteButton, { selected: userstate.favourited, "aria-label": star }, void 0, false, {
      fileName: "public/mod/forum/js/esm/src/discussionlist/components/DiscussionActions.tsx",
      lineNumber: 132,
      columnNumber: 17
    }, this),
    showBell && !compact && /* @__PURE__ */ jsxDEV(SubscribeButton, { selected: userstate.subscribed, "aria-label": subscribe }, void 0, false, {
      fileName: "public/mod/forum/js/esm/src/discussionlist/components/DiscussionActions.tsx",
      lineNumber: 135,
      columnNumber: 17
    }, this),
    (menuStar || menuBell || showPin || showLock) && /* @__PURE__ */ jsxDEV(
      Dropdown,
      {
        label: actions,
        iconOnly: true,
        appearance: "subtle",
        size: "sm",
        placement: "bottom-end",
        startIcon: /* @__PURE__ */ jsxDEV("i", { className: "fa-solid fa-ellipsis-vertical", "aria-hidden": "true" }, void 0, false, {
          fileName: "public/mod/forum/js/esm/src/discussionlist/components/DiscussionActions.tsx",
          lineNumber: 144,
          columnNumber: 32
        }, this),
        children: /* @__PURE__ */ jsxDEV("div", { className: "mod_forum-discussionactions-menu", children: [
          menuStar && /* @__PURE__ */ jsxDEV(
            DropdownItemAction,
            {
              label: userstate.favourited ? unstar : star,
              startIcon: icon(userstate.favourited, "star")
            },
            void 0,
            false,
            {
              fileName: "public/mod/forum/js/esm/src/discussionlist/components/DiscussionActions.tsx",
              lineNumber: 148,
              columnNumber: 29
            },
            this
          ),
          menuBell && /* @__PURE__ */ jsxDEV(
            DropdownItemAction,
            {
              label: userstate.subscribed ? unsubscribe : subscribe,
              startIcon: icon(userstate.subscribed, "bell")
            },
            void 0,
            false,
            {
              fileName: "public/mod/forum/js/esm/src/discussionlist/components/DiscussionActions.tsx",
              lineNumber: 154,
              columnNumber: 29
            },
            this
          ),
          showPin && /* @__PURE__ */ jsxDEV(
            DropdownItemAction,
            {
              label: pinned ? unpin : pin,
              startIcon: /* @__PURE__ */ jsxDEV("i", { className: "fa-solid fa-thumbtack", "aria-hidden": "true" }, void 0, false, {
                fileName: "public/mod/forum/js/esm/src/discussionlist/components/DiscussionActions.tsx",
                lineNumber: 162,
                columnNumber: 44
              }, this)
            },
            void 0,
            false,
            {
              fileName: "public/mod/forum/js/esm/src/discussionlist/components/DiscussionActions.tsx",
              lineNumber: 160,
              columnNumber: 29
            },
            this
          ),
          showLock && /* @__PURE__ */ jsxDEV(
            DropdownItemAction,
            {
              label: locked ? unlock : lock,
              startIcon: /* @__PURE__ */ jsxDEV("i", { className: `fa-solid fa-${locked ? "lock-open" : "lock"}`, "aria-hidden": "true" }, void 0, false, {
                fileName: "public/mod/forum/js/esm/src/discussionlist/components/DiscussionActions.tsx",
                lineNumber: 168,
                columnNumber: 44
              }, this)
            },
            void 0,
            false,
            {
              fileName: "public/mod/forum/js/esm/src/discussionlist/components/DiscussionActions.tsx",
              lineNumber: 166,
              columnNumber: 29
            },
            this
          )
        ] }, void 0, true, {
          fileName: "public/mod/forum/js/esm/src/discussionlist/components/DiscussionActions.tsx",
          lineNumber: 146,
          columnNumber: 21
        }, this)
      },
      void 0,
      false,
      {
        fileName: "public/mod/forum/js/esm/src/discussionlist/components/DiscussionActions.tsx",
        lineNumber: 138,
        columnNumber: 17
      },
      this
    )
  ] }, void 0, true, {
    fileName: "public/mod/forum/js/esm/src/discussionlist/components/DiscussionActions.tsx",
    lineNumber: 130,
    columnNumber: 9
  }, this);
}
__name(DiscussionActions, "DiscussionActions");
export {
  DiscussionActions as default
};
//# sourceMappingURL=DiscussionActions.dev.js.map
