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
    useSyncExternalStore,
} from 'react';
import {
    Dropdown,
    DropdownItemAction,
    FavouriteButton,
} from '@moodlehq/design-system';
import type {SummaryDiscussion} from '../types';
import {getStrings} from '@moodle/lms/core/stringUtils';
import SubscribeButton from '@moodle/lms/mod_forum/SubscribeButton';

export type DiscussionActionsProps = {
    /** The discussion of one discussion list summary. */
    discussion: SummaryDiscussion;
};

/** The strings the controls need, in the order they are requested. */
const STRINGS = [
    {key: 'actions', component: 'core'},
    {key: 'addtofavourites', component: 'mod_forum'},
    {key: 'removefromfavourites', component: 'mod_forum'},
    {key: 'subscribediscussion', component: 'mod_forum'},
    {key: 'unsubscribediscussion', component: 'mod_forum'},
    {key: 'pindiscussion', component: 'mod_forum'},
    {key: 'unpindiscussion', component: 'mod_forum'},
    {key: 'lockdiscussion', component: 'mod_forum'},
    {key: 'unlockdiscussion', component: 'mod_forum'},
];

/**
 * Whether the viewport is below the sm breakpoint (576 px), where the star and bell move into the menu.
 *
 * @returns True on a narrow viewport.
 */
const useCompact = (): boolean => {
    const mediaQueryList = useMemo(() => globalThis.matchMedia('(max-width: 575.98px)'), []);

    const subscribe = useCallback((onStoreChange: () => void) => {
        mediaQueryList.addEventListener('change', onStoreChange);
        return () => {
            mediaQueryList.removeEventListener('change', onStoreChange);
        };
    }, [mediaQueryList]);

    return useSyncExternalStore(subscribe, () => mediaQueryList.matches);
};

/**
 * Render the controls the user is allowed to use on a discussion.
 *
 * Each control shows only when its flag in discussion.capabilities is true (lock needs manage and no
 * timed lock). From the sm breakpoint the star and bell are buttons and the menu holds the other
 * actions; below it they are the first items of the menu. The kebab shows only when the menu has an
 * item. The controls show the state from discussion.userstate and do nothing on activation yet.
 *
 * @param props What the controls show.
 * @param props.discussion The discussion of one discussion list summary.
 * @returns The controls, or null when the user can use none of them.
 */
export default function DiscussionActions({discussion}: DiscussionActionsProps) {
    const compact = useCompact();
    const [labels, setLabels] = useState<string[] | null>(null);
    const {capabilities, userstate, pinned, locked, istimelocked} = discussion;
    const showStar = capabilities.favourite;
    const showBell = capabilities.subscribe;
    const showPin = capabilities.pin;
    // Locking is a manager action, and a discussion locked by a timer cannot be toggled by hand.
    const showLock = capabilities.manage && !istimelocked;
    const show = showStar || showBell || showPin || showLock;

    useEffect(() => {
        if (!show) {
            return undefined;
        }

        let cancelled = false;
        void getStrings(STRINGS).then(strings => {
            if (!cancelled) {
                setLabels(strings);
            }

            return undefined;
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
    const icon = (active: boolean, name: string) => (
        <i className={`fa-${active ? 'solid' : 'regular'} fa-${name}`} aria-hidden='true' />
    );

    return (
        <div className='mod_forum-discussionactions'>
            {showStar && !compact && (
                <FavouriteButton selected={userstate.favourited} aria-label={star} />
            )}
            {showBell && !compact && (
                <SubscribeButton selected={userstate.subscribed} aria-label={subscribe} />
            )}
            {(menuStar || menuBell || showPin || showLock) && (
                <Dropdown
                    label={actions}
                    iconOnly
                    appearance='subtle'
                    size='sm'
                    placement='bottom-end'
                    startIcon={<i className='fa-solid fa-ellipsis-vertical' aria-hidden='true' />}
                >
                    <div className='mod_forum-discussionactions-menu'>
                        {menuStar && (
                            <DropdownItemAction
                                label={userstate.favourited ? unstar : star}
                                startIcon={icon(userstate.favourited, 'star')}
                            />
                        )}
                        {menuBell && (
                            <DropdownItemAction
                                label={userstate.subscribed ? unsubscribe : subscribe}
                                startIcon={icon(userstate.subscribed, 'bell')}
                            />
                        )}
                        {showPin && (
                            <DropdownItemAction
                                label={pinned ? unpin : pin}
                                startIcon={<i className='fa-solid fa-thumbtack' aria-hidden='true' />}
                            />
                        )}
                        {showLock && (
                            <DropdownItemAction
                                label={locked ? unlock : lock}
                                startIcon={<i className={`fa-solid fa-${locked ? 'lock-open' : 'lock'}`} aria-hidden='true' />}
                            />
                        )}
                    </div>
                </Dropdown>
            )}
        </div>
    );
}
