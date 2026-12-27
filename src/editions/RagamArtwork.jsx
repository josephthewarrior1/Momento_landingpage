/* eslint-disable react/prop-types */
import { studioAttributes } from './studioLooks.js';
import './ragam-artwork.css';

// The fixed artwork opens over the couple's editable portrait. Keep these two
// layers separate so a crop or replacement photo can never move the hinges.
export default function RagamArtwork({ look, names, title, eyebrow, titleProps, eyebrowProps, date,
    thumbnail, heading: Heading, studioRoot, priority, Names, children }) {
    const gate = studioRoot === '/assets/try/studio' ? '/assets/try/' + look + '/cover.webp'
        : (thumbnail ? '/assets/templates/studio/thumb/ragam/' : '/assets/ragam/') + look + '/gate.webp';
    const image = { src: gate, alt: '', draggable: false, decoding: 'async',
        loading: thumbnail ? 'lazy' : 'eager', [priority]: thumbnail ? 'low' : 'high' };
    const pair = look === 'gerbang-kencana' || look === 'puri-senja';
    return <div className="ed-art ed-ragam" data-edition={look} data-thumb={thumbnail || undefined}
        {...studioAttributes(look)}>
        <div className="rg-doors" aria-hidden="true">
            {pair ? <>
                <div className="rg-panel rg-left"><img {...image}/></div>
                <div className="rg-panel rg-right"><img {...image}/></div>
            </> : <img className="rg-cover" {...image}/>}
            {look === 'janji-giok' && <div className="rg-seal"><img {...image}/></div>}
        </div>
        <div className="ed-type">
            <div className="ed-line"><span className="ed-kicker" {...eyebrowProps}>
                {eyebrow || 'The Wedding of'}
            </span></div>
            <Heading className="ed-title" {...titleProps}>
                <Names look={look} names={names} title={title}/>
            </Heading>
            {children && date && <time className="ed-date">{date}</time>}
        </div>
        {!children && date && <time className="rg-date">{date}</time>}
        {children}
    </div>;
}
