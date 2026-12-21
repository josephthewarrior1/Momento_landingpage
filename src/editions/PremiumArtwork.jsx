/* eslint-disable react/prop-types */
import { studioAttributes, studioImage } from './studioLooks.js';

// A single sprig drawn in ink, reflected around the French window.
function Sprig() {
    return <g>
        <path d="M0 0Q-16-26 1-60Q11-78 6-102M-7-19Q-27-29-24-57M-6-29Q12-42 21-64M-6-39Q-14-53-13-63"/>
        <path d="M-23-45Q-35-54-30-63Q-21-57-23-45ZM-17-32Q-19-47-13-53Q-10-42-17-32ZM4-38Q17-40 20-48Q11-50 4-38ZM12-50Q6-62 14-68Q18-60 12-50ZM1-61Q13-69 20-66Q17-59 1-61ZM7-76Q-7-83 0-92Q7-90 7-76ZM8-89Q15-100 23-98Q22-91 8-89Z"/>
        <path d="M6-102C-2-106-3-118-1-122L6-116L11-126Q18-109 6-102ZM6-102Q9-108 6-116M-24-56Q-18-62-22-68Q-29-65-24-56ZM-13-63Q-20-68-15-75Q-7-71-13-63ZM21-64Q20-75 28-74Q32-66 21-64Z"/>
    </g>;
}

export function LinenInk() {
    return <svg className="pr-ink" viewBox="0 0 200 180" aria-hidden="true" fill="none"
        stroke="currentColor" strokeWidth=".62" strokeLinecap="round" strokeLinejoin="round">
        <g transform="translate(4 184) rotate(28)"><Sprig/></g>
        <g transform="translate(40 194) rotate(-9) scale(.66)"><Sprig/></g>
        <g transform="translate(197 187) scale(-1 1) rotate(32)"><Sprig/></g>
        <path d="M101 182Q91 115 110 83M99 167Q69 160 58 119Q91 128 99 167ZM99 151Q103 124 142 104Q138 132 99 151ZM110 83C94 80 92 65 98 51L107 63L116 47Q124 79 110 83ZM110 83L107 63M110 83L121 54Q131 79 110 83Z"/>
    </svg>;
}

export function PremiumDecor({ design, root, thumbnail, className = '', ...attrs }) {
    if (!design.art && design.layout !== 'aurum') return null;
    const accent = design.art || 'chateau-violette';
    return <img {...attrs} className={'pr-decor ' + className} aria-hidden="true" alt=""
        src={root + (thumbnail ? '/thumb' : '') + '/decor/' + accent + '.webp'} draggable={false}/>;
}

function Flourish({ style }) {
    return <svg className="pr-scrollwork" viewBox="-80 -14 160 28" aria-hidden="true" fill="none"
        stroke="currentColor" strokeWidth=".78" strokeLinecap="round" strokeLinejoin="round">
        {[-1,1].map(side => <g key={side} transform={'scale(' + side + ',1)'}>
            {style === 'voyage' ? <path d="M9 0H53L61-3L66 0L61 3L53 0M68 0H77M24-2L28-6L32-2M24 2L28 6L32 2"/> :
                <path d="M0 0C12 13 22-9 31-4S35 3 32 2C28-3 47-2 49 0Q52 2 62 0L76 0M7 2Q14-10 22-8Q20-3 7 2M20-1Q29 9 41 3Q39 8 28 6M47 0L55-3L59 0L55 3Z"/>}
        </g>)}
        <path d="M0-12Q1-2 8 0Q1 2 0 12Q-1 2-8 0Q-1-2 0-12Z" fill="currentColor"/>
    </svg>;
}

function GardenDoors() {
    return <div className="pr-doors" aria-hidden="true">
        {[0,1].map(i => <div key={i} className="pr-leaf">
            <svg viewBox="0 0 90 300" fill="none" stroke="currentColor" strokeWidth=".8">
                <path d="M8 4H82V296H8ZM12 8H78V292H12ZM16 32Q35 31 45 13Q55 31 74 32V268Q55 269 45 287Q35 269 16 268Z"/>
                {[0,1].map(k => <g key={k} transform={k ? 'translate(90 300) rotate(180)' : ''}>
                    <path d="M45 30Q33 65 23 66Q20 79 45 107Q70 79 67 66Q57 65 45 30ZM45 50V95M29 64Q21 86 45 83Q69 86 61 64Q45 98 29 64ZM24 52Q42 51 45 80Q48 51 66 52M22 104Q37 99 45 120Q53 99 68 104"/>
                </g>)}
                {Array.from({ length:8 },(_,n) => <path key={n} transform={'rotate(' + 45*n + ' 45 150)'} d="M45 150Q31 138 45 124Q59 138 45 150Z"/>)}
                <circle cx="45" cy="150" r="8" fill="currentColor"/>
            </svg>
        </div>)}
    </div>;
}

function Cameos({ design, src, attrs, root, thumbnail, imageStyle, Mark, names }) {
    const sample = src && src === studioImage(design, 'cover', root, thumbnail);
    const images = sample ? ['groom', 'bride'].map(role => studioImage(design, role, root, thumbnail)) : [src];
    return <div className="pr-cameos" aria-hidden="true">
        {images.map((url, i) => <div key={i}>{url ? <img {...attrs} alt="" src={url} style={sample ? undefined : imageStyle}/> : <Mark names={names}/>}</div>)}
        {sample && <svg viewBox="0 0 32 30" fill="currentColor"><path d="M16 28C9 21 1 16 1 9C1 0 11-2 16 6C21-2 31 0 31 9C31 16 23 21 16 28Z"/></svg>}
    </div>;
}

export default function PremiumArtwork({ design, names, title, label, titleProps, eyebrowProps, date,
    src, imageStyle, thumbnail, Heading, studioRoot, attrs, Names, Mark, children }) {
    const { layout, id } = design;
    const linen = layout === 'linen';
    const aurum = layout === 'aurum';
    const gate = layout === 'riad' || layout === 'joglo';
    const ship = layout === 'voyage';
    const bloom = { design, root: studioRoot, thumbnail, ...attrs };
    const linenSample = linen && src === studioImage(design, 'cover', studioRoot, thumbnail)
        && (!imageStyle || (imageStyle.objectPosition === '50% 50%' && imageStyle.transform === 'scale(1)'));
    return <div className="ed-art pr-art" data-edition={id} data-thumb={thumbnail || undefined} {...studioAttributes(id)}>
        <div className="pr-land" aria-hidden="true">
            {src && <img {...attrs} alt="" src={src} style={linenSample ? { objectPosition: '50% 30%' } : imageStyle}/>}
        </div>
        {linen && <><i className="pr-window" aria-hidden="true"/><LinenInk/></>}
        {aurum && <i className="pr-filigree" aria-hidden="true"/>}
        {!linen && !ship && <>
            <PremiumDecor {...bloom} className="pr-west"/>
            <PremiumDecor {...bloom} className="pr-east"/>
        </>}
        {ship && <div className="pr-sea" aria-hidden="true"><PremiumDecor {...bloom} className="pr-vessel"/></div>}
        {layout === 'provence' && <i className="pr-butterfly" aria-hidden="true"/>}
        {!linen && !thumbnail && <div className="pr-fireflies" aria-hidden="true">
            {Array.from({length: 14},(_, n) => <i key={n} style={{
                top: (5 + n * 47 % 79) + '%', left: (7 + n * 37 % 89) + '%', animationDelay: -n * .61 + 's',
            }}/>)}
        </div>}
        <div className="ed-type">
            {ship && <Flourish style={layout}/>}
            <div className="ed-line"><span className="ed-kicker" {...eyebrowProps}>{label}</span></div>
            {aurum && <Cameos {...{ design, src, attrs, thumbnail, imageStyle, Mark, names }} root={studioRoot}/>}
            <Heading className="ed-title" {...titleProps}>
                <Names look={id} names={names} title={title} stack={!aurum}/>
            </Heading>
            {date && <time className="ed-date">{date}</time>}
            {!linen && !ship && <Flourish style={layout}/>}
        </div>
        {children}
        {!thumbnail && children && gate && <GardenDoors/>}
        {!thumbnail && children && linen && <div className="pr-folds" aria-hidden="true"><i/><i/></div>}
    </div>;
}
