import React from 'react';
import { Animation } from 'gatsby-theme-portfolio-minimal/src/components/Animation';
import { Section } from 'gatsby-theme-portfolio-minimal/src/components/Section';
import { GatsbyImage } from 'gatsby-plugin-image';
import { Button, ButtonType } from 'gatsby-theme-portfolio-minimal/src/components/Button';
import { PageSection } from 'gatsby-theme-portfolio-minimal/src/types';
import { useLocalDataSource } from 'gatsby-theme-portfolio-minimal/src/sections/Interests/data';
import './interests.css';
import { useRef, useEffect, useState } from 'react';

import { IconType } from 'react-icons';

import {
    FaUsers,
    FaListUl,
    FaChartLine,
    FaTasks,
    FaSearch,
    FaPencilRuler,
    FaPaintBrush,
    FaChartBar,
    FaVrCardboard
} from 'react-icons/fa';

import { SiR, SiUnity, SiBlender } from 'react-icons/si';


function useInView(threshold = 0.1) {
    const ref = useRef<HTMLDivElement>(null);
    const [isVisible, setIsVisible] = useState(false);
  
    useEffect(() => {
      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setIsVisible(true);
          }
        },
        { threshold }
      );
  
      if (ref.current) observer.observe(ref.current);
      return () => observer.disconnect();
    }, [threshold]);
  
    return [ref, isVisible] as const;
  }


  function useMediaQuery(query: string) {
    const [matches, setMatches] = useState<boolean>(() =>
      typeof window !== "undefined" ? window.matchMedia(query).matches : false
    );
  
    useEffect(() => {
      const mql = window.matchMedia(query);
      const handler = (e: MediaQueryListEvent) => setMatches(e.matches);
      mql.addEventListener("change", handler);
      return () => mql.removeEventListener("change", handler);
    }, [query]);
  
    return matches;
}



const categoryHeadings: Record<string, string> = {
    "Customer Discovery": "Product",
    "UX Research": "Design",
    "SQL": "Data & Analytics",
    "TypeScript": "Software Development",
    "Spatial Computing": "Creative Technologies"
};

const fallbackIcons: Record<string, IconType> = {
    "Customer Discovery": FaUsers,
    "Feature Scoping": FaListUl,
    "PostHog": FaChartLine,
    "Linear": FaTasks,
    "UX Research": FaSearch,
    "Rapid Prototyping": FaPencilRuler,
    "Illustrator": FaPaintBrush,
    "R": SiR,
    "Redash": FaChartBar,
    "Spatial Computing": FaVrCardboard,
    "Unity": SiUnity,
    "Blender": SiBlender,
};

export function InterestsSection(
    props: PageSection
): React.ReactElement {

    const response = useLocalDataSource();
    const data = response.allInterestsJson.sections[0];

    const isSmallScreen = useMediaQuery("(max-width: 519px)");

    const initiallyShownInterests = 4;

    const [shownInterests, setShownInterests] =
        React.useState<number>(
            isSmallScreen
                ? initiallyShownInterests
                : data.interests.length
        );

    useEffect(() => {
        setShownInterests(
            isSmallScreen
                ? initiallyShownInterests
                : data.interests.length
        );
    }, [isSmallScreen, data.interests.length]);

    const shouldShowButton =
        isSmallScreen &&
        shownInterests < data.interests.length &&
        data.button.visible !== false;

    const [leafRef, inView] = useInView();

    const showWideLeaves =
        useMediaQuery("(min-width: 1400px)");

    const leafDelayBase = showWideLeaves ? 1000 : 0;

    function loadMoreHandler() {
        setShownInterests(data.interests.length);
    }

    const gridRef = useRef<HTMLDivElement>(null);

useEffect(() => {
    const grid = gridRef.current;

    if (!grid) return;

    function updateGradientPositions() {
        if (!grid) return;

        grid.querySelectorAll<HTMLElement>(".Interest")
            .forEach((card) => {
                card.style.setProperty(
                    "--tile-x",
                    `${card.offsetLeft}px`
                );

                card.style.setProperty(
                    "--tile-y",
                    `${card.offsetTop}px`
                );
            });
    }

    updateGradientPositions();

    const observer = new ResizeObserver(
        updateGradientPositions
    );

    observer.observe(grid);

    window.addEventListener(
        "resize",
        updateGradientPositions
    );

    return () => {
        observer.disconnect();

        window.removeEventListener(
            "resize",
            updateGradientPositions
        );
    };
}, [shownInterests]);

    return (
        <Animation type="fadeUp">
            <Section
                anchor={props.sectionId}
                heading="My Toolkit"
            >

                <div className="LeavesWrapper" ref={leafRef}>
                    <div className={`Leaf LeafLeft1 ${inView ? 'fade-down' : ''}`} />
                    <div className={`Leaf LeafLeft2 ${inView ? 'fade-down' : ''}`} />
                    <div className={`Leaf LeafLeft3 ${inView ? 'fade-down' : ''}`} />
                    <div className={`Leaf LeafLeft4 ${inView ? 'fade-down' : ''}`} />

                    <div className={`Leaf LeafRight1 ${inView ? 'fade-down' : ''}`} />
                    <div className={`Leaf LeafRight2 ${inView ? 'fade-down' : ''}`} />
                    <div className={`Leaf LeafRight3 ${inView ? 'fade-down' : ''}`} />
                    <div className={`Leaf LeafRight4 ${inView ? 'fade-down' : ''}`} />
                </div>

                <div className="Interests" ref={gridRef}>

                    {data.interests
                        .slice(0, shownInterests)
                        .map((interest, key) => {

                        const category =
                            categoryHeadings[interest.label];

                        const FallbackIcon =
                            fallbackIcons[interest.label];

                        const image =
                            interest.image?.src
                                ?.childImageSharp?.gatsbyImageData;

                        return (
                            <React.Fragment key={interest.label}>

                                {category && (
                                    <h4 className="InterestCategory">
                                        {category}
                                    </h4>
                                )}

                                <div className="Interest">

                                    <Animation
                                        type="scaleIn"
                                        delay={leafDelayBase + key * 100}
                                    >
                                        <>
                                            {image ? (
                                                <GatsbyImage
                                                    image={image}
                                                    className="Icon"
                                                    alt=""
                                                />
                                            ) : FallbackIcon ? (
                                                <FallbackIcon
                                                    className="Icon FallbackIcon"
                                                    aria-hidden="true"
                                                />
                                            ) : null}

                                            {interest.label}
                                        </>
                                    </Animation>

                                </div>

                            </React.Fragment>
                        );
                    })}

                    {shouldShowButton && (
                        <Animation
                            type="scaleIn"
                            delay={(shownInterests + 1) * 100}
                        >
                            <div className="loadMore">
                                <Button
                                    type={ButtonType.BUTTON}
                                    onClickHandler={loadMoreHandler}
                                    label={data.button.label}
                                />
                            </div>
                        </Animation>
                    )}

                </div>
            </Section>
        </Animation>
    );
}