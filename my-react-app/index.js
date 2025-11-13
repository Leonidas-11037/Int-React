import { useState } from 'react';
import { showcaseList } from './data.js';

export default function Gallery() {
    const [index, setIndex] = useState(0);
    const [showMore, setShowMore] = useState(false);
    const hasNext = index < showcaseList.length - 1;

    function handleNextClick() {
        if (hasNext) {
            setIndex(index + 1);
        } else {
            setIndex(0);
        }
    }

    function handleMoreClick() {
        setShowMore(!showMore);
    }

    let showcase = showcaseList[index];
    return (
        <>
            <button onClick={handleNextClick}>
                Next
            </button>
            <h2>
                <i>{showcase.name} </i>
                by {showcase.artist}
            </h2>
            <h3>
                ({index + 1} of {showcaseList.length})
            </h3>
            <button onClick={handleMoreClick}>
                {showMore ? 'Hide' : 'Show'} details
            </button>
            {showMore && <p>{showcase.description}</p>}
            <img
                src={showcase.src}
                alt={showcase.alt}
            />
        </>
    );
}

