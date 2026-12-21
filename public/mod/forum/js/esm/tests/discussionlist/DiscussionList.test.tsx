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
 * Tests for mod_forum/discussionlist/DiscussionList.
 *
 * The hook and the child components have their own tests, so they are replaced here by stand-ins that show
 * which branch of the list rendered and what it was given.
 *
 * @copyright  2026 Andi Permana <andi.permana@moodle.com>
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */

import {render, screen, within} from '@testing-library/react';
import DiscussionList from '@moodle/lms/mod_forum/discussionlist/DiscussionList';
import type {DiscussionListProps} from '@moodle/lms/mod_forum/discussionlist/DiscussionList';
import type {UseDiscussionListResult} from '@moodle/lms/mod_forum/discussionlist/useDiscussionList';
import type {
    DiscussionListNotice,
    DiscussionListResponse,
    DiscussionSummary,
} from '@moodle/lms/mod_forum/discussionlist/types';

const mockUseDiscussionList = jest.fn();
jest.mock('@moodle/lms/mod_forum/discussionlist/useDiscussionList', () => ({
    useDiscussionList: (...args: unknown[]) => mockUseDiscussionList(...args),
}));

jest.mock('@moodle/lms/mod_forum/discussionlist/components/DiscussionCard', () => ({
    __esModule: true,
    'default': ({summary, tracked}: {summary: DiscussionSummary; tracked: boolean}) => (
        <article data-testid='card' data-tracked={String(tracked)}>{summary.discussion.name}</article>
    ),
}));
jest.mock('@moodle/lms/mod_forum/discussionlist/components/LoadingState', () => ({
    __esModule: true,
    'default': () => <div data-testid='loading' />,
}));
jest.mock('@moodle/lms/mod_forum/discussionlist/components/EmptyState', () => ({
    __esModule: true,
    'default': () => <div data-testid='empty' />,
}));
jest.mock('@moodle/lms/mod_forum/discussionlist/components/ErrorState', () => ({
    __esModule: true,
    'default': () => <div data-testid='error' />,
}));
jest.mock('@moodle/lms/mod_forum/discussionlist/components/Notices', () => ({
    __esModule: true,
    'default': ({notices}: {notices: DiscussionListNotice[]}) => (
        <div data-testid='notices' data-count={notices.length} />
    ),
}));

const PROPS: DiscussionListProps = {
    forumId: 7,
    cmId: 2,
    contextId: 3,
    type: 'general',
    sortOrder: 1,
    page: 0,
    perPage: 100,
    groupId: 0,
};

/**
 * Build a summary with only the fields the list reads.
 *
 * @param id The summary and discussion id.
 * @param name The discussion name.
 * @returns The summary.
 */
const makeSummary = (id: number, name: string): DiscussionSummary => ({
    id,
    discussion: {id, name},
} as unknown as DiscussionSummary);

/**
 * Build a response with only the fields the list reads.
 *
 * @param summaries The summaries of the response.
 * @param tracked The forum.userstate.tracked value.
 * @param notices The notices of the response.
 * @returns The response.
 */
const makeResponse = (
    summaries: DiscussionSummary[],
    tracked = 1,
    notices: DiscussionListNotice[] = [],
): DiscussionListResponse => ({
    forum: {userstate: {tracked, subscribed: 0}},
    notices,
    summaries,
    totalCount: summaries.length,
} as unknown as DiscussionListResponse);

/**
 * Set what the hook returns.
 *
 * @param state The fields to change from a loaded empty list.
 */
const setHookState = (state: Partial<UseDiscussionListResult>) => {
    mockUseDiscussionList.mockReturnValue({
        query: {},
        setQuery: jest.fn(),
        reload: jest.fn(),
        isLoading: false,
        error: null,
        items: [],
        data: null,
        ...state,
    });
};

describe('mod_forum/discussionlist/DiscussionList', () => {
    beforeEach(() => {
        mockUseDiscussionList.mockReset();
    });

    it('shows the loading state until the first response arrives', () => {
        setHookState({isLoading: true});
        render(<DiscussionList {...PROPS} />);

        expect(screen.getByTestId('loading')).toBeInTheDocument();
        expect(screen.queryByTestId('empty')).not.toBeInTheDocument();
        expect(screen.queryByRole('list')).not.toBeInTheDocument();
    });

    it('shows the error state, not the empty state, when the request fails', () => {
        setHookState({error: new Error('Network failure')});
        render(<DiscussionList {...PROPS} />);

        expect(screen.getByTestId('error')).toBeInTheDocument();
        expect(screen.queryByTestId('empty')).not.toBeInTheDocument();
        expect(screen.queryByTestId('loading')).not.toBeInTheDocument();
    });

    it('shows the error state even when an older list is still loaded', () => {
        const items = [makeSummary(1, 'First')];
        setHookState({error: new Error('Network failure'), items, data: makeResponse(items)});
        render(<DiscussionList {...PROPS} />);

        expect(screen.getByTestId('error')).toBeInTheDocument();
        expect(screen.queryByRole('list')).not.toBeInTheDocument();
    });

    it('shows the notices and the empty state when the forum has no discussions', () => {
        const notices: DiscussionListNotice[] = [{type: 'info', kind: 'qanda', message: 'Q&A'}];
        setHookState({data: makeResponse([], 1, notices)});
        render(<DiscussionList {...PROPS} />);

        expect(screen.getByTestId('notices')).toHaveAttribute('data-count', '1');
        expect(screen.getByTestId('empty')).toBeInTheDocument();
        expect(screen.queryByRole('list')).not.toBeInTheDocument();
    });

    it('shows the notices, the header and one list item per discussion when loaded', () => {
        const items = [makeSummary(1, 'First'), makeSummary(2, 'Second'), makeSummary(3, 'Third')];
        const notices: DiscussionListNotice[] = [{type: 'info', kind: 'eachuser', message: 'Each person'}];
        setHookState({items, data: makeResponse(items, 1, notices)});
        const {container} = render(<DiscussionList {...PROPS} />);

        const noticesElement = screen.getByTestId('notices');
        expect(noticesElement).toHaveAttribute('data-count', '1');
        const box = container.querySelector('.mod_forum-discussionlist-container');
        expect(noticesElement.nextElementSibling).toBe(box);
        expect(box?.firstElementChild).toHaveClass('mod_forum-discussionlist-header');
        const listItems = within(screen.getByRole('list')).getAllByRole('listitem');
        expect(listItems).toHaveLength(3);
        expect(listItems.map(item => item.textContent)).toEqual(['First', 'Second', 'Third']);
        expect(screen.queryByTestId('empty')).not.toBeInTheDocument();
    });

    it('keeps the current list on screen while the next one loads', () => {
        const items = [makeSummary(1, 'First')];
        setHookState({isLoading: true, items, data: makeResponse(items)});
        render(<DiscussionList {...PROPS} />);

        expect(screen.getAllByTestId('card')).toHaveLength(1);
        expect(screen.queryByTestId('loading')).not.toBeInTheDocument();
    });

    it.each([
        [1, 'true'],
        [0, 'false'],
    ])('passes tracked to every card when forum.userstate.tracked is %i', (tracked, expected) => {
        const items = [makeSummary(1, 'First'), makeSummary(2, 'Second')];
        setHookState({items, data: makeResponse(items, tracked)});
        render(<DiscussionList {...PROPS} />);

        for (const card of screen.getAllByTestId('card')) {
            expect(card).toHaveAttribute('data-tracked', expected);
        }
    });

    it('loads the forum with the sort, page and page size from the props', () => {
        setHookState({});
        render(<DiscussionList {...PROPS} forumId={7} sortOrder={5} page={2} perPage={10} />);

        expect(mockUseDiscussionList).toHaveBeenCalledWith(7, {sortOrder: 5, page: 2, perPage: 10});
    });

    it('leaves the group out when it is 0, so the route uses the current group', () => {
        setHookState({});
        render(<DiscussionList {...PROPS} groupId={0} />);

        expect(mockUseDiscussionList.mock.calls[0][1]).not.toHaveProperty('groupId');
    });

    it('sends the group when the page has one', () => {
        setHookState({});
        render(<DiscussionList {...PROPS} groupId={12} />);

        expect(mockUseDiscussionList).toHaveBeenCalledWith(7, {sortOrder: 1, page: 0, perPage: 100, groupId: 12});
    });
});
