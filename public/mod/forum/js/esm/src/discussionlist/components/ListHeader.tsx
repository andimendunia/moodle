// This file is part of Moodle - http://moodle.org/
//
// Moodle is free software: you can redistribute it and/or modify
// it under the terms of the GNU General Public License as published by
// the Free Software Foundation, either version 3 of the License, or
// (at your option) any later version.
//
// Moodle is distributed in the hope that it will be useful,
// but WITHOUT ANY WARRANTY; without even the implied warranty of
// MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.  See the
// GNU General Public License for more details.
//
// You should have received a copy of the GNU General Public License
// along with Moodle.  If not, see <http://www.gnu.org/licenses/>.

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

import type {ReactNode} from 'react';

export type ListHeaderProps = {
    /** What the start area of the header shows. */
    start?: ReactNode;
    /** What the end area of the header shows. */
    end?: ReactNode;
};

/**
 * Render the header row of the discussion list.
 *
 * @param props What the header shows.
 * @param props.start What the start area shows.
 * @param props.end What the end area shows.
 * @returns The header row.
 */
export default function ListHeader({start, end}: ListHeaderProps) {
    return (
        <div className='mod_forum-discussionlist-header'>
            <div className='mod_forum-discussionlist-header-start'>{start}</div>
            <div className='mod_forum-discussionlist-header-end'>{end}</div>
        </div>
    );
}
