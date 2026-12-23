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
 * Jest tests for the DiscussionActions component.
 *
 * @module     mod_forum/tests/discussionlist/components/DiscussionActions
 * @copyright  2026 Andi Permana <andi.permana@moodle.com>
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */

import {act, render, screen} from '@testing-library/react';
import DiscussionActions from '../../../src/discussionlist/components/DiscussionActions';
import type {SummaryDiscussion} from '../../../src/discussionlist/types';

// @moodlehq/design-system is ESM only, so Jest cannot resolve it from a CommonJS test bundle.
// Stand the design system controls in with the markup they render.
jest.mock('@moodlehq/design-system', () => ({
    FavouriteButton: ({selected, ...props}: {selected?: boolean}) => (
        <button type='button' aria-pressed={selected} data-testid='star' {...props} />
    ),
    Dropdown: ({label, startIcon, iconOnly, children}: {label: string; startIcon?: unknown; iconOnly?: boolean; children: unknown}) => (
        <div data-testid='dropdown'>
            <button type='button' aria-label={iconOnly ? label : undefined} aria-expanded='false'>{startIcon as never}</button>
            <div role='menu'>{children as never}</div>
        </div>
    ),
    DropdownItemAction: ({label, startIcon}: {label: string; startIcon?: unknown}) => (
        <button type='button' role='menuitem'>{startIcon as never}{label}</button>
    ),
}), {virtual: true});

type Capabilities = SummaryDiscussion['capabilities'];

const NONE: Capabilities = {subscribe: false, move: false, pin: false, post: false, manage: false, favourite: false};
const ALL: Capabilities = {subscribe: true, move: true, pin: true, post: true, manage: true, favourite: true};

/**
 * Stand in for window.matchMedia.
 *
 * @param matches Whether the viewport is below the sm breakpoint.
 * @returns A callback that flips the result and notifies listeners.
 */
const mockMatchMedia = (matches: boolean) => {
    const listeners = new Set<() => void>();
    const mediaQueryList = {
        matches,
        addEventListener: (_event: string, listener: () => void) => {
            listeners.add(listener);
        },
        removeEventListener: (_event: string, listener: () => void) => {
            listeners.delete(listener);
        },
    };
    window.matchMedia = jest.fn().mockReturnValue(mediaQueryList) as unknown as typeof window.matchMedia;
    return (next: boolean) => {
        mediaQueryList.matches = next;
        listeners.forEach(listener => listener());
    };
};

/**
 * Build the discussion fields the actions read.
 *
 * @param capabilities The capabilities that are true.
 * @param overrides Other fields to change.
 * @returns The discussion.
 */
const makeDiscussion = (capabilities: Partial<Capabilities>, overrides: Partial<SummaryDiscussion> = {}): SummaryDiscussion => ({
    id: 5,
    pinned: false,
    locked: false,
    istimelocked: false,
    userstate: {favourited: false, subscribed: false},
    capabilities: {...NONE, ...capabilities},
    ...overrides,
}) as SummaryDiscussion;

/**
 * Render the actions and wait for their strings.
 *
 * @param discussion The discussion to render.
 * @returns The render result.
 */
const renderActions = async(discussion: SummaryDiscussion) => {
    let result!: ReturnType<typeof render>;
    await act(async() => {
        result = render(<DiscussionActions discussion={discussion} />);
    });
    return result;
};

describe('DiscussionActions', () => {
    beforeEach(() => {
        const mock = (globalThis as any).mockString;
        mock('actions', 'core', 'Actions');
        mock('addtofavourites', 'mod_forum', 'Star this discussion');
        mock('removefromfavourites', 'mod_forum', 'Unstar this discussion');
        mock('subscribediscussion', 'mod_forum', 'Subscribe to this discussion');
        mock('unsubscribediscussion', 'mod_forum', 'Unsubscribe from this discussion');
        mock('pindiscussion', 'mod_forum', 'Pin this discussion');
        mock('unpindiscussion', 'mod_forum', 'Unpin this discussion');
        mock('lockdiscussion', 'mod_forum', 'Lock this discussion');
        mock('unlockdiscussion', 'mod_forum', 'Unlock this discussion');
        mockMatchMedia(false);
    });

    describe('from the sm breakpoint', () => {
        it('shows the star, the bell and the menu for a row with all capabilities', async() => {
            await renderActions(makeDiscussion(ALL));

            expect(screen.getByRole('button', {name: 'Star this discussion'})).toBeInTheDocument();
            expect(screen.getByRole('button', {name: 'Subscribe to this discussion'})).toBeInTheDocument();
            expect(screen.getByRole('button', {name: 'Actions'})).toBeInTheDocument();
            expect(screen.getByRole('menuitem', {name: 'Pin this discussion'})).toBeInTheDocument();
            expect(screen.getAllByRole('menuitem').map(item => item.textContent)).toEqual([
                'Pin this discussion',
                'Lock this discussion',
            ]);
        });

        it('renders nothing for a row with no capabilities', async() => {
            const {container} = await renderActions(makeDiscussion({}));

            expect(container).toBeEmptyDOMElement();
        });

        it.each([
            ['favourite', {favourite: true}, ['Star this discussion'], false],
            ['subscribe', {subscribe: true}, ['Subscribe to this discussion'], false],
            ['pin', {pin: true}, ['Actions'], true],
            ['favourite and subscribe', {favourite: true, subscribe: true}, [
                'Star this discussion', 'Subscribe to this discussion',
            ], false],
        ])('shows only the controls of %s', async(_, capabilities, names, hasMenuItem) => {
            await renderActions(makeDiscussion(capabilities));

            const buttons = screen.getAllByRole('button').filter(button => button.getAttribute('role') !== 'menuitem');
            expect(buttons.map(button => button.getAttribute('aria-label'))).toEqual(names);
            expect(screen.queryAllByRole('menuitem').length > 0).toBe(hasMenuItem);
        });

        it('does not show a control for capabilities that have none yet', async() => {
            const {container} = await renderActions(makeDiscussion({move: true, post: true}));

            expect(container).toBeEmptyDOMElement();
        });

        it('shows the state of the discussion on the star and the bell', async() => {
            await renderActions(makeDiscussion(ALL, {userstate: {favourited: true, subscribed: true}}));

            expect(screen.getByTestId('star')).toHaveAttribute('aria-pressed', 'true');
            const bell = screen.getByRole('button', {name: 'Subscribe to this discussion'});
            expect(bell).toHaveAttribute('aria-pressed', 'true');
            expect(bell.querySelector('i')).toHaveClass('fa-solid');
        });

        it('shows an unset state when the user has not starred or subscribed', async() => {
            await renderActions(makeDiscussion(ALL));

            expect(screen.getByTestId('star')).toHaveAttribute('aria-pressed', 'false');
            const bell = screen.getByRole('button', {name: 'Subscribe to this discussion'});
            expect(bell).toHaveAttribute('aria-pressed', 'false');
            expect(bell.querySelector('i')).toHaveClass('fa-regular');
        });

        it('shows the menu with only Lock for a user who can manage but not pin', async() => {
            await renderActions(makeDiscussion({manage: true}));

            expect(screen.getByRole('button', {name: 'Actions'})).toBeInTheDocument();
            expect(screen.getAllByRole('menuitem').map(item => item.textContent)).toEqual(['Lock this discussion']);
            // The regular Font Awesome set has no lock glyph, so the item must use the solid one.
            expect(screen.getByRole('menuitem', {name: 'Lock this discussion'}).querySelector('i')).toHaveClass('fa-solid', 'fa-lock');
        });

        it('offers to unlock a locked discussion', async() => {
            await renderActions(makeDiscussion({manage: true}, {locked: true}));

            expect(screen.getByRole('menuitem', {name: 'Unlock this discussion'})).toBeInTheDocument();
            expect(screen.getByRole('menuitem', {name: 'Unlock this discussion'}).querySelector('i')).toHaveClass('fa-solid', 'fa-lock-open');
        });

        it('hides Lock for a discussion locked by a timer', async() => {
            const {container} = await renderActions(makeDiscussion({manage: true}, {istimelocked: true}));

            expect(container).toBeEmptyDOMElement();
        });

        it('offers to unpin a pinned discussion', async() => {
            await renderActions(makeDiscussion({pin: true}, {pinned: true}));

            expect(screen.getByRole('menuitem', {name: 'Unpin this discussion'})).toBeInTheDocument();
        });

        it('wraps the menu items so the portalled menu can be stacked above the stretched link', async() => {
            await renderActions(makeDiscussion(ALL));

            const wrapper = screen.getByRole('menu').querySelector(':scope > .mod_forum-discussionactions-menu');
            expect(wrapper).not.toBeNull();
            expect(wrapper).toContainElement(screen.getByRole('menuitem', {name: 'Pin this discussion'}));
        });

        it('keeps each control a separate button', async() => {
            await renderActions(makeDiscussion(ALL));

            expect(screen.getAllByRole('button').filter(button => button.getAttribute('role') !== 'menuitem')).toHaveLength(3);
            expect(screen.queryByRole('link')).not.toBeInTheDocument();
        });
    });

    describe('below the sm breakpoint', () => {
        beforeEach(() => {
            mockMatchMedia(true);
        });

        it('moves the star and the bell into the menu, before the other items', async() => {
            await renderActions(makeDiscussion(ALL));

            expect(screen.queryByTestId('star')).not.toBeInTheDocument();
            expect(screen.queryByRole('button', {name: 'Subscribe to this discussion'})).not.toBeInTheDocument();
            expect(screen.getAllByRole('menuitem').map(item => item.textContent)).toEqual([
                'Star this discussion',
                'Subscribe to this discussion',
                'Pin this discussion',
                'Lock this discussion',
            ]);
            expect(screen.getAllByRole('button').filter(button => button.getAttribute('role') !== 'menuitem')).toHaveLength(1);
        });

        it('offers to unstar and unsubscribe when the discussion is starred and subscribed', async() => {
            await renderActions(makeDiscussion({favourite: true, subscribe: true}, {
                userstate: {favourited: true, subscribed: true},
            }));

            expect(screen.getAllByRole('menuitem').map(item => item.textContent)).toEqual([
                'Unstar this discussion',
                'Unsubscribe from this discussion',
            ]);
        });

        it('shows only the items the capabilities allow', async() => {
            await renderActions(makeDiscussion({subscribe: true}));

            expect(screen.getAllByRole('menuitem').map(item => item.textContent)).toEqual(['Subscribe to this discussion']);
        });

        it('renders nothing for a row with no capabilities', async() => {
            const {container} = await renderActions(makeDiscussion({}));

            expect(container).toBeEmptyDOMElement();
        });

        it('switches layout when the viewport crosses the breakpoint', async() => {
            const resize = mockMatchMedia(false);
            await renderActions(makeDiscussion(ALL));
            expect(screen.getByTestId('star')).toBeInTheDocument();

            await act(async() => {
                resize(true);
            });

            expect(screen.queryByTestId('star')).not.toBeInTheDocument();
            expect(screen.getAllByRole('menuitem')).toHaveLength(4);
        });
    });
});
