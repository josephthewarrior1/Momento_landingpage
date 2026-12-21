/* eslint-disable react/prop-types */
import { studioAttributes, studioImage, twoPrints } from './studioLooks.js';
import PremiumArtwork from './PremiumArtwork.jsx';

const marks = new Set([
    'monogram', 'crest', 'foil', 'fan', 'toile', 'lantern', 'blossom', 'palace', 'book',
    'daily', 'caption', 'jade', 'blue-bird', 'pink-bird', 'emblem', 'emerald', 'stone', 'gallery',
    'black-type', 'white-type', 'pure-mark', 'gilt-mark', 'sable',
]);
const stack = new Set([
    'castle', 'forest', 'reef', 'snow', 'lantern', 'temple', 'shadow', 'gadang',
    'garden', 'landscape', 'meadow', 'cottage', 'bridge', 'island', 'portal', 'ribbon',
    'credits', 'magazine', 'grain', 'concert', 'sunbeam', 'road', 'corners', 'hydrangea',
]);
const flourishes = new Set([
    'palace', 'arch', 'curtain', 'scallop', 'summit', 'garland', 'olive', 'dove',
    'celestial', 'mihrab', 'sketch', 'alcove', 'deco', 'rose-noir', 'florist', 'crimson',
    'court', 'wreath', 'botany', 'twilight', 'terrace',
]);

function Ornament({ design }) {
    if (design.palette === 'navy' || design.group === 'castles') return <>
        <path d="M-46 0H-18l6-3 4 3m54 0H18l-6-3-4 3M0-11Q1-1 8 0 1 1 0 11-1 1-8 0-1-1 0-11Z"/>
        <g fill="currentColor"><circle cx="-29" cy="0" r="1.2"/><circle cx="29" cy="0" r="1.2"/></g>
    </>;
    if (['gallery', 'posters', 'suite', 'type'].includes(design.group)) return <>
        <path d="M-49-2H-11M49 2H11M-3 6l6-12"/>
        <circle r="4" cx="-4"/><circle r="4" cx="4"/>
    </>;
    if (design.category === 'Adat' || design.category === 'Luxury') return <>
        <path d="M0-11C4-6 11-1 0 8-11-1-4-6 0-11ZM-4 2Q-16-11-24-1T-49-1M4 2Q16-11 24-1T49-1"/>
        {[-1,1].map(side => <path key={side} transform={'scale('+side+',1)'} d="M2 6Q14-3 17 1T12 3M5 4Q17 13 33-4L42-5 32-2Q35 3 30 5L26 3"/>)}
    </>;
    return <>
        {[-1,1].map(side => <g key={side} transform={'scale('+side+',1)'}>
            <path d="M-3 6Q15 7 42-6M10 5Q15-5 23-5Q19 3 10 5ZM24 1Q31 4 40 1L33-1ZM32-2Q33-10 42-10L37-5ZM38-4Q49-10 49-4L39-4"/>
            <circle cx="9" cy="-2" r="1.6"/><circle cx="28" cy="-6" r="1.3"/>
        </g>)}
        <path d="M0-9Q5-2 0 5-5-2 0-9Z"/>
    </>;
}

export function StudioFlourish({ design }) {
    return <svg aria-hidden="true" className="st-ornament" viewBox="-51 -12 102 24"
        fill="none" stroke="currentColor" strokeWidth=".7" strokeLinejoin="round" strokeLinecap="round">
        <Ornament design={design}/>
    </svg>;
}

function Constellation() {
    return <div className="st-stars" aria-hidden="true">
        {Array.from({ length: 13 }, (_, i) => <i key={i} style={{
            left: (4 + (i * 37) % 92) + '%', top: (5 + (i * 53) % 89) + '%',
            '--lag': -(i * .73) + 's',
        }}/>)}
    </div>;
}

function Plate({ design, src, secondary, setting, Mark, names, attributes }) {
    const { layout } = design;
    return <div className={'st-plate' + (secondary ? ' st-second' : '')} aria-hidden="true">
        <div className="st-frame">
            {src ? <img {...attributes} src={src} style={setting} alt=""/> : <Mark names={names}/>}
        </div>
        {!secondary && flourishes.has(layout) && <StudioFlourish design={design}/>}
        {layout === 'window' && <><i className="st-window"/><i className="st-window"/></>}
    </div>;
}

// A small, separately encoded image is available only for bundled sample plates.
// An uploaded URL (including its signature/crop) must pass through unchanged.
function sampleUrl(design, role, value, root, small) {
    if (!small || !value || value !== studioImage(design, role, root)) return value;
    return studioImage(design, role, root, true);
}

export default function StudioArtwork({ design, names, title, eyebrow, titleProps, eyebrowProps, date,
    src, imageStyle, secondStyle, second, thumbnail, heading: Heading, studioRoot, priority,
    Names, Mark, children }) {
    const { layout, id, group, album, art } = design;
    const attrs = { [priority]: thumbnail ? 'low' : 'high', loading: thumbnail ? 'lazy' : 'eager',
        decoding: 'async', draggable: false };
    const primary = sampleUrl(design, 'cover', src, studioRoot, thumbnail);
    const alternate = sampleUrl(design, 'scene', second, studioRoot, thumbnail);
    const background = album ? art && studioImage(design, 'art', studioRoot, thumbnail) : primary;
    const label = eyebrow || (design.category === 'Adat' ? 'Pernikahan' : 'The Wedding of');
    if (group === 'premium') return <PremiumArtwork {...{ design, names, title, label, titleProps, eyebrowProps,
        date, imageStyle, thumbnail, Heading, studioRoot, attrs, Names, Mark }} src={primary}>
        {children}
    </PremiumArtwork>;
    const number = date?.match(/^\d{1,2}\b/)?.[0];
    const props = { design, names, Mark, attributes: attrs };
    const centered = setting => !setting || (setting.objectPosition === '50% 50%' && setting.transform === 'scale(1)');
    const wideSample = ['black-type', 'emerald', 'road'].includes(layout)
        && primary === studioImage(design, 'cover', studioRoot, thumbnail) && centered(imageStyle);
    const focus = (url, setting) => {
        if (!url || !url.startsWith(studioRoot + '/') || !centered(setting)) return setting;
        // Landscape cutouts need more headroom than the editor's centered crop.
        const position = {
            news: 2, daily: 10, film: 3, concert: 2, stone: 0, corners: 3,
            'ribbon-strip': 0, 'blue-bird': 8, 'pink-bird': 6, crimson: 3, balinese: 12,
        }[layout];
        return position == null ? setting : { ...setting, objectPosition: '50% ' + position + '%' };
    };
    const lights = ['castles', 'drawing'].includes(group) || ['prism','celestial','rose-noir','sable','sky','fan','pearl','storybook'].includes(layout);
    return <div className="ed-art" data-edition={id} data-thumb={thumbnail || undefined}
        data-wide-sample={wideSample || undefined} {...studioAttributes(id)}>
        {background && <div className="st-field" aria-hidden="true">
            <img {...attrs} className="st-painting" src={background} alt=""/>
        </div>}
        {layout === 'curtain' && background && <div className="st-field" aria-hidden="true">
            <img {...attrs} className="st-painting" src={background} alt=""/>
        </div>}
        {['fold', 'letterpress'].includes(layout) && <i className="st-mail-back" aria-hidden="true"/>}
        {twoPrints(design) && !['strip','ribbon-strip','gallery'].includes(layout) && <Plate {...props} src={alternate || primary} setting={focus(alternate || primary, secondStyle || imageStyle)} secondary/>}
        {album && <Plate {...props} src={primary} setting={focus(primary, imageStyle)}/>}
        {['fold', 'letterpress'].includes(layout) && <div className="st-pocket" aria-hidden="true"><Mark names={names}/></div>}
        {['strip','ribbon-strip','gallery'].includes(layout) && primary && <div className="st-contact" aria-hidden="true">
            {[primary, alternate || primary, primary].map((url, i) => <img {...attrs} src={url} alt="" key={i} style={focus(url, i === 1 ? secondStyle : imageStyle)}/>)}
        </div>}
        {lights && <Constellation/>}
        <div className="st-light" aria-hidden="true"/>
        {number && ['concert','news','daily','magazine'].includes(layout) && <span aria-hidden="true" className="st-number">{number}</span>}
        <div className="ed-type">
            {marks.has(layout) && <Mark names={names}/>}
            {['castle','forest','reef','snow','temple','shadow','ribbon','vellum','sable','crimson','wave'].includes(layout) && <StudioFlourish design={design}/>}
            <div className="ed-line"><span className="ed-kicker" {...eyebrowProps}>{label}</span></div>
            <Heading className="ed-title" {...titleProps}>
                <Names look={id} names={names} title={title} stack={stack.has(layout)}/>
            </Heading>
            {date && <time className="ed-date">{date}</time>}
        </div>
        {children}
    </div>;
}
