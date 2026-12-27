import React from 'react';
import { Helmet } from 'react-helmet';

import { Logo } from 'gatsby-theme-portfolio-minimal/src/components/Logo';
import { Link } from 'gatsby-theme-portfolio-minimal/src/components/Link';
import { Animation } from 'gatsby-theme-portfolio-minimal/src/components/Animation';
import { useMediaQuery } from 'gatsby-theme-portfolio-minimal/src/hooks/useMediaQuery';
import { useSiteConfiguration } from 'gatsby-theme-portfolio-minimal/src/hooks/useSiteConfiguration';

import * as classes from './style.module.css';

const projectLinks = [
    { label: 'All Projects', url: '/#projects' },
    { label: 'Hack@Brown', url: '/hackatbrown/' },
    { label: 'Dash', url: '/dash/' },
    { label: 'CanGo', url: '/cango/' },
    { label: 'Haptic Earthquake Visualization', url: '/vrearthquake/' },
];

export function Header(): React.ReactElement {
    const [open, setOpen] = React.useState(false);
    const [projectsOpen, setProjectsOpen] = React.useState(false);

    const dropdownRef = React.useRef<HTMLDivElement>(null);
    const toggleRef = React.useRef<HTMLButtonElement>(null);
    const burgerRef = React.useRef<HTMLButtonElement>(null);

    const siteConfiguration = useSiteConfiguration();
    const isDesktopBreakpoint = useMediaQuery('(min-width: 992px)');

    function closeNavigation() {
        setOpen(false);
        setProjectsOpen(false);
    }

    // Reset navigation when switching between desktop and mobile.
    React.useEffect(() => {
        closeNavigation();
    }, [isDesktopBreakpoint]);

    // Close the desktop dropdown when clicking outside.
    React.useEffect(() => {
        function handleOutsideClick(event: PointerEvent) {
            if (
                isDesktopBreakpoint &&
                dropdownRef.current &&
                !dropdownRef.current.contains(event.target as Node)
            ) {
                setProjectsOpen(false);
            }
        }

        document.addEventListener('pointerdown', handleOutsideClick);

        return () =>
            document.removeEventListener('pointerdown', handleOutsideClick);
    }, [isDesktopBreakpoint]);

    // Keyboard support.
    React.useEffect(() => {
        function handleEscape(event: KeyboardEvent) {
            if (event.key !== 'Escape') return;

            if (projectsOpen) {
                setProjectsOpen(false);
                toggleRef.current?.focus();
            } else if (open) {
                setOpen(false);
                burgerRef.current?.focus();
            }
        }

        document.addEventListener('keydown', handleEscape);

        return () =>
            document.removeEventListener('keydown', handleEscape);
    }, [projectsOpen, open]);

    const projectsDropdown = (
        <div
            className={classes.ProjectsDropdown}
            ref={dropdownRef}
            onBlur={(event) => {
                if (
                    isDesktopBreakpoint &&
                    !event.currentTarget.contains(
                        event.relatedTarget as Node | null
                    )
                ) {
                    setProjectsOpen(false);
                }
            }}
        >
            <button
                ref={toggleRef}
                type="button"
                className={classes.ProjectsToggle}
                aria-expanded={projectsOpen}
                aria-controls="header-project-links"
                onClick={() => setProjectsOpen((previous) => !previous)}
            >
                Projects

                <span
                    aria-hidden="true"
                    className={`${classes.Chevron} ${
                        projectsOpen ? classes.ChevronOpen : ''
                    }`}
                />
            </button>

            <div
                id="header-project-links"
                className={classes.ProjectsMenu}
                hidden={!projectsOpen}
            >
                {projectLinks.map((project) => (
                    <Link
                        key={project.url}
                        to={project.url}
                        className={classes.ProjectLink}
                        onClick={closeNavigation}
                    >
                        {project.label}
                    </Link>
                ))}
            </div>
        </div>
    );

    const navigationItems = (
        <>
            {siteConfiguration.navigation.header.map((linkObject) => {
                if (linkObject.url === '/#projects') {
                    return (
                        <React.Fragment key={linkObject.url}>
                            {projectsDropdown}
                        </React.Fragment>
                    );
                }

                return (
                    <Link
                        key={linkObject.url}
                        to={linkObject.url}
                        className={classes.NavLink}
                        onClick={closeNavigation}
                    >
                        {linkObject.label}
                    </Link>
                );
            })}

            {siteConfiguration.navigation.ctaButton?.url &&
            siteConfiguration.navigation.ctaButton?.label ? (
                <Link
                    to={siteConfiguration.navigation.ctaButton.url}
                    target={
                        siteConfiguration.navigation.ctaButton.openNewTab
                            ? '_blank'
                            : undefined
                    }
                    className={classes.CtaButton}
                    onClick={closeNavigation}
                >
                    {siteConfiguration.navigation.ctaButton.label}
                </Link>
            ) : null}
        </>
    );

    const sideNavigationBar = (
        <>
            <button
                ref={burgerRef}
                type="button"
                className={classes.Burger}
                aria-label={open ? 'Close navigation' : 'Open navigation'}
                aria-expanded={open}
                aria-controls="mobile-navigation"
                onClick={() => {
                    if (open) {
                        closeNavigation();
                    } else {
                        setOpen(true);
                    }
                }}
            >
                <span
                    style={
                        open
                            ? { transform: 'rotate(45deg)' }
                            : undefined
                    }
                />

                <span
                    style={
                        open
                            ? { transform: 'translateX(20px)', opacity: 0 }
                            : undefined
                    }
                />

                <span
                    style={
                        open
                            ? { transform: 'rotate(-45deg)' }
                            : undefined
                    }
                />
            </button>

            <div
                id="mobile-navigation"
                className={classes.SideBarWrapper}
                style={
                    open
                        ? {
                              transform: 'translateX(0)',
                              visibility: 'visible',
                          }
                        : undefined
                }
                aria-hidden={!open}
            >
                <nav
                    className={classes.SideNavigationBar}
                    aria-label="Main navigation"
                >
                    {navigationItems}
                </nav>
            </div>

            <div
                className={classes.SideBarBackdrop}
                style={open ? { display: 'block' } : undefined}
                onClick={closeNavigation}
                aria-hidden="true"
            />
        </>
    );

    const topNavigationBar = (
        <nav
            className={classes.TopNavigationBar}
            aria-label="Main navigation"
        >
            {navigationItems}
        </nav>
    );

    return (
        <header className={classes.Header}>
            <Helmet
                bodyAttributes={{
                    class: open ? classes.Blurred : undefined,
                }}
            />

            <Animation
                className={classes.ContentWrapper}
                type="fadeDown"
            >
                <Link
                    to="/"
                    aria-label="Home"
                    onClick={closeNavigation}
                >
                    <Logo
                        fontSize="2rem"
                        color="var(--primary-color)"
                    />
                </Link>

                {isDesktopBreakpoint
                    ? topNavigationBar
                    : sideNavigationBar}
            </Animation>
        </header>
    );
}