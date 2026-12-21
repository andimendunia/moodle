import{useDiscussionList as f}from"@moodle/lms/mod_forum/discussionlist/useDiscussionList";import p from"@moodle/lms/mod_forum/discussionlist/components/DiscussionCard";import L from"@moodle/lms/mod_forum/discussionlist/components/EmptyState";import v from"@moodle/lms/mod_forum/discussionlist/components/ErrorState";import y from"@moodle/lms/mod_forum/discussionlist/components/ListHeader";import D from"@moodle/lms/mod_forum/discussionlist/components/LoadingState";import b from"@moodle/lms/mod_forum/discussionlist/components/Notices";import{jsx as s,jsxs as m}from"react/jsx-runtime";/**
 * Root React component for the forum discussion list.
 *
 * Mounted from mod/forum/view.php via
 * html_writer::react_component('@moodle/lms/mod_forum/discussionlist/DiscussionList', $props).
 *
 * @module     mod_forum/discussionlist/DiscussionList
 * @copyright  2026 Andi Permana <andi.permana@moodle.com>
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */function g({forumId:u,sortOrder:n,page:d,perPage:c,groupId:r}){const t={sortOrder:n,page:d,perPage:c};r>0&&(t.groupId=r);const{error:a,items:i,data:o}=f(u,t);if(a)return s("div",{className:"mod_forum-discussionlist",children:s(v,{})});if(!o)return s("div",{className:"mod_forum-discussionlist",children:s(D,{})});const l=o.forum.userstate.tracked===1;return m("div",{className:"mod_forum-discussionlist",children:[s(b,{notices:o.notices}),i.length===0&&s(L,{}),i.length>0&&m("div",{className:"mod_forum-discussionlist-container",children:[s(y,{}),s("ul",{className:"mod_forum-discussionlist-items",role:"list",children:i.map(e=>s("li",{className:"mod_forum-discussionlist-item",children:s(p,{summary:e,tracked:l})},e.id))})]})]})}export{g as default};
