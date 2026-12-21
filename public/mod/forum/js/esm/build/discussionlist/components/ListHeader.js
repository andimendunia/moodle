import{jsx as e,jsxs as i}from"react/jsx-runtime";/**
 * The header row at the top of the forum discussion list.
 *
 * The header holds the list controls in a start area and an end area. Both areas are always rendered, even
 * when empty, so the end area stays on the right when the start area has nothing to show.
 *
 * @module     mod_forum/discussionlist/components/ListHeader
 * @copyright  2026 Muhammad Arnaldo <muhammad.arnaldo@moodle.com>
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */function t({start:d,end:s}){return i("div",{className:"mod_forum-discussionlist-header",children:[e("div",{className:"mod_forum-discussionlist-header-start",children:d}),e("div",{className:"mod_forum-discussionlist-header-end",children:s})]})}export{t as default};
