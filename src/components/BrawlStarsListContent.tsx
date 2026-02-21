import {useEffect, useState} from 'react';
import type {BrawlerProps} from "../interfaces/BrawlerProps.ts";
import BrawlerPreview from "./BrawlerPreview.tsx";
import styled from 'styled-components';

export default function BrawlStarsListContent() {
    const [brawlers, setBrawlers] = useState<BrawlerProps[]>([]);

    useEffect(() => {
        async function fetchData() {
            const res = await fetch(`https://api.brawlapi.com/v1/brawlers`);
            const jsonRed = await res.json();
            setBrawlers(jsonRed.list);
        }


        fetchData()
            .then(()=>console.log("Okay"))
            .catch((e)=>console.log("This => "+e));
    },);

    const AllBrawlersDiv = styled.div`
        display: flex;
        flex-flow: row wrap;
        justify-content: space-evenly;
        font-family: Helvetica, sans-serif;
    `

    return (
        <div>
            <h1>Brawl Stars Brawlers:</h1>
            <AllBrawlersDiv>
                {brawlers.map((a) => {
                    return <BrawlerPreview brawler={a}/>
                })}
            </AllBrawlersDiv>
        </div>
    )
}