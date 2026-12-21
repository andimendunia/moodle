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
 * Tests for mod_forum/discussionlist/components/ListHeader.
 *
 * @copyright  2026 Muhammad Arnaldo <muhammad.arnaldo@moodle.com>
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */

import {render} from '@testing-library/react';
import ListHeader from '@moodle/lms/mod_forum/discussionlist/components/ListHeader';

/**
 * Get the start and end areas of a rendered header.
 *
 * @param container The element the header was rendered in.
 * @returns The header and its two areas.
 */
const getAreas = (container: HTMLElement) => {
    const header = container.querySelector('.mod_forum-discussionlist-header');
    return {
        header,
        start: header?.querySelector('.mod_forum-discussionlist-header-start'),
        end: header?.querySelector('.mod_forum-discussionlist-header-end'),
    };
};

describe('mod_forum/discussionlist/components/ListHeader', () => {
    it('renders both areas even when they are empty', () => {
        const {container} = render(<ListHeader />);
        const {header, start, end} = getAreas(container);

        expect(header).toBeInTheDocument();
        expect(start).toBeEmptyDOMElement();
        expect(end).toBeEmptyDOMElement();
    });

    it('renders the start content first and the end content last', () => {
        const {container} = render(<ListHeader start={<span>Start</span>} end={<span>End</span>} />);
        const {header, start, end} = getAreas(container);

        expect(start).toHaveTextContent('Start');
        expect(end).toHaveTextContent('End');
        expect(header?.firstElementChild).toBe(start);
        expect(header?.lastElementChild).toBe(end);
    });

    it('keeps the end area when only the start area is empty', () => {
        const {container} = render(<ListHeader end={<span>End</span>} />);
        const {start, end} = getAreas(container);

        expect(start).toBeEmptyDOMElement();
        expect(end).toHaveTextContent('End');
    });
});
