/* eslint-disable react/prop-types */
import { useEffect, useLayoutEffect, useRef, version } from 'react';
import { studioLook } from './studioLooks.js';
import StudioArtwork from './StudioArtwork.jsx';
import { isRagam } from './ragam.js';
import RagamArtwork from './RagamArtwork.jsx';
import './edition-artwork.css';
import './studio-artwork.css';
import './studio-frames.css';
import './studio-editorial.css';
import './studio-suite.css';
import './studio-motion.css';
import './premium-artwork.css';

const useMeasure = typeof window === 'undefined' ? useEffect : useLayoutEffect;
const priority = version.startsWith('18.') ? 'fetchpriority' : 'fetchPriority';

// Side bearings for the script capitals before an upright serif. The longest
// flourishes sit above the cap height and need only their lower part spaced out.
const bearings = {
    larasati: { A: 35, C: 24, F: 25, G: 21, L: 29, T: 43, V: 25, W: 22, Y: 23, Z: 7 },
    'after-hours': { E: 17, L: 18, N: 36, P: 20, S: 22, V: 22, X: 3, Z: 0 },
};

function Lettering({ word, look }) {
    // A script capital belongs to its word. Keep combined accents and non-Latin names intact.
    const spacing = bearings[look];
    if (!spacing || !/^[A-Za-z](?!\p{M})/u.test(word)) return <bdi>{word}</bdi>;
    const capital = word[0].toUpperCase();
    const gap = spacing[capital] ?? (look === 'larasati' ? 16 : 10);
    return <bdi><em style={{ marginRight: gap / 100 + 'em' }}>{capital}</em>{word.slice(1)}</bdi>;
}

export function EditionNames({ look, names, title, stack = false }) {
    const words = (title ? [title] : names).filter(Boolean);
    const stacked = words.length === 2 && (stack || look === 'after-hours' || words.join('').length > 14);
    const ref = useRef(null);
    const label = words.join(' & ');
    useMeasure(() => {
        const box = ref.current;
        if (!box || typeof getComputedStyle !== 'function' || !box.style?.removeProperty) return undefined;
        // Measure real glyphs rather than guessing from character count. Use the
        // unscaled advance width so a short replacement name grows back immediately.
        let active = true;
        const fit = () => {
            if (!active || !box?.clientWidth) return;
            box.style.removeProperty('--ed-fit');
            const width = box.clientWidth * (look === 'velluto' || studioLook(look) ? .88 : .95);
            const scale = Array.from(box.children).reduce((min, child) => {
                if (child.tagName !== 'SPAN') return min;
                const styles = getComputedStyle(child);
                const inset = parseFloat(styles.paddingLeft) + parseFloat(styles.paddingRight);
                return Math.min(min, (width - inset) / Math.max(1, child.scrollWidth - inset));
            }, 1);
            if (scale < 1) box.style.setProperty('--ed-fit', String(scale));
        };
        const observer = typeof ResizeObserver === 'undefined' ? null : new ResizeObserver(fit);
        observer?.observe(box);
        fit();
        box?.ownerDocument?.fonts?.ready?.then(fit);
        return () => { active = false; observer?.disconnect(); };
    }, [label, look, stacked]);
    const text = words.map((word, n) => <Lettering word={word} key={n} look={look} />);
    const amp = <i aria-hidden="true">&amp;</i>;
    return <span ref={ref} className={'ed-names' + (stacked ? ' ed-two' : '')} aria-label={label}>
        {title ? <span className="ed-authored">{title}</span> : stacked ? <><span>{text[0]}</span>{amp}<span>{text[1]}</span></>
            : <span>{text.length === 2 ? <>{text[0]} {amp} {text[1]}</> : <Lettering word={label} look={look} />}</span>}
    </span>;
}

export function EditionMark({ names }) {
    return <span className="ed-mark" aria-hidden="true">
        {names.map((name, index) => <i key={index}>{Array.from(name?.trim() || '')[0]}</i>)}
    </span>;
}

function Envelope({ src, second, seal, loading, imageStyle, secondStyle, date }) {
    return <div className="ed-mail" aria-hidden="true">
        <div className="ed-mail-back"/>
        {[src, second || src].map((url, index) => <div key={index} className={'ed-print ed-print-' + index}>
            {url && <img src={url} alt="" draggable={false} loading={loading} style={index ? secondStyle : imageStyle}/>}
        </div>)}
        <div className="ed-mail-pocket"><span/>{date && <time>{date}</time>}</div>
        <img className="ed-stamp" loading={loading} src={seal} alt="" draggable={false}/>
    </div>;
}

// Kept identical in the storefront and guest renderer. Only the page owns
// navigation, music, guest identity, image URLs and the price of an order.
export default function EditionArtwork({ look, names, title, eyebrow, titleProps, eyebrowProps, date, src,
    imageStyle, secondStyle, second, seal, thumbnail = false, children, heading = 'div', studioRoot }) {
    const design = studioLook(look);
    if (isRagam(look)) return <RagamArtwork {...{ look, names, title, eyebrow, titleProps, eyebrowProps, date,
        thumbnail, heading, studioRoot, priority }} Names={EditionNames}>{children}</RagamArtwork>;
    if (design) return <StudioArtwork {...{ design, names, title, eyebrow, titleProps, eyebrowProps, date,
        src, imageStyle, secondStyle, second, thumbnail, heading, studioRoot, priority }}
        Names={EditionNames} Mark={EditionMark}>{children}</StudioArtwork>;
    const veil = look === 'velluto';
    const film = look === 'after-hours';
    const headingText = eyebrow || (look === 'larasati' ? 'Pernikahan' : 'The Wedding of');
    const Heading = heading;
    const loading = thumbnail ? 'lazy' : 'eager';
    return <div className="ed-art" data-edition={look} data-thumb={thumbnail || undefined}>
        {!veil && src && <div className="ed-field">
            <img className="ed-land" src={src} alt="" style={imageStyle} loading={loading} draggable={false} {...{ [priority]: thumbnail ? 'low' : 'high' }}/>
        </div>}
        {film && <div className="ed-burn" aria-hidden="true"/>}
        {!film && !veil && <div className="ed-breeze" aria-hidden="true"><i/><i/><i/><i/><i/></div>}
        {veil && <Envelope {...{ src, second, seal, imageStyle, secondStyle, date, loading }}/>}
        <div className="ed-type">
            {look === 'villa-fiore' && <EditionMark names={names}/>}
            <div className="ed-line">
                <span className="ed-kicker" {...eyebrowProps}>{headingText}</span>
                {film && date && <><i aria-hidden="true"/><time>{date}</time></>}
            </div>
            <Heading className="ed-title" {...titleProps}>
                <EditionNames {...{ look, names, title }}/>
            </Heading>
            {!film && !veil && date && <time className="ed-date">{date}</time>}
        </div>
        {children}
    </div>;
}
